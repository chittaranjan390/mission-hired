import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { weekNumberFrom } from '@/lib/adaptivePlan'
import ReviewClient from './ReviewClient'

// Weekly Review — the loop-closer. The program tracks effort everywhere
// else; this page is where outcomes get reported and next week's emphasis
// gets decided from evidence.
export default async function ReviewPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data: settings } = await supabase
    .from('user_settings').select('start_date')
    .eq('user_id', user.id).single()
  const startDate = settings?.start_date ?? new Date().toISOString().split('T')[0]
  const week = weekNumberFrom(startDate)

  // This week's activity (effort side of the retro)
  const weekStart = new Date(new Date(startDate).getTime() + (week - 1) * 7 * 86400000)
  const weekStartStr = weekStart.toISOString().split('T')[0]

  const [tasksRes, habitsRes, drillsRes, quizRes, timeRes, outcomesRes] = await Promise.all([
    supabase.from('task_completions').select('task_key')
      .eq('user_id', user.id).like('task_key', `w${week}-%`),
    supabase.from('habit_logs').select('id', { count: 'exact', head: true })
      .eq('user_id', user.id).gte('log_date', weekStartStr),
    supabase.from('drill_logs').select('id', { count: 'exact', head: true })
      .eq('user_id', user.id).gte('log_date', weekStartStr),
    supabase.from('quiz_scores').select('topic_id, pct').eq('user_id', user.id),
    supabase.from('daily_summary').select('total_seconds')
      .eq('user_id', user.id).gte('summary_date', weekStartStr),
    supabase.from('weekly_outcomes').select('*').eq('user_id', user.id)
      .order('week_number', { ascending: true }),
  ])

  const quizzes = quizRes.data ?? []
  const activity = {
    tasksDone: (tasksRes.data ?? []).length,
    tasksTotal: 12, // 6 per track × 2 tracks
    habitLogs: habitsRes.count ?? 0,
    habitTarget: 28, // 4 habits × 7 days
    drills: drillsRes.count ?? 0,
    quizAvg: quizzes.length
      ? Math.round(quizzes.reduce((s: number, q: any) => s + (q.pct ?? 0), 0) / quizzes.length)
      : null,
    hours: Math.round(((timeRes.data ?? []).reduce((s: number, d: any) => s + (d.total_seconds ?? 0), 0) / 3600) * 10) / 10,
  }

  return (
    <div className="p-7 max-w-4xl page-enter">
      <div className="mb-6">
        <h1 className="font-display text-[24px] font-bold tracking-tight">Weekly Review 🧭</h1>
        <p className="text-muted-2 text-sm mt-1">
          Week {week} · Effort is tracked automatically — report the outcomes, and next
          week's plan adapts to where your funnel actually breaks.
        </p>
      </div>
      <ReviewClient
        userId={user.id}
        week={week}
        activity={activity}
        outcomes={outcomesRes.data ?? []}
      />
    </div>
  )
}
