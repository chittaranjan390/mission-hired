import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { WEEK_DATA, QUOTES } from '@/lib/data'
import { getBacklogCount } from '@/lib/backlog'
import Link from 'next/link'
import { format } from 'date-fns'
import TimeHeatmap from '@/components/TimeHeatmap'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const [settingsRes, tasksRes, habitsRes, drillsRes, quizRes, summaryRes] = await Promise.all([
    supabase.from('user_settings').select('start_date').eq('user_id', user.id).single(),
    supabase.from('task_completions').select('task_key').eq('user_id', user.id),
    supabase.from('habit_logs').select('habit_id').eq('user_id', user.id).eq('log_date', new Date().toISOString().split('T')[0]),
    supabase.from('drill_logs').select('log_date').eq('user_id', user.id),
    supabase.from('quiz_scores').select('pct').eq('user_id', user.id),
    supabase.from('daily_summary').select('summary_date, total_seconds').eq('user_id', user.id).order('summary_date', { ascending: false }).limit(30),
  ])

  const startDate = settingsRes.data?.start_date ?? new Date().toISOString().split('T')[0]
  const daysSinceStart = Math.max(1, Math.min(30,
    Math.floor((Date.now() - new Date(startDate).getTime()) / 86400000) + 1
  ))

  const completedTasks = new Set((tasksRes.data ?? []).map((r: any) => r.task_key))
  const totalTasks = 48
  const tasksDone = completedTasks.size
  const overallPct = Math.round((tasksDone / totalTasks) * 100)

  const habitsToday = habitsRes.data?.length ?? 0
  const drillsDone = drillsRes.data?.length ?? 0
  const quizScores = quizRes.data ?? []
  const quizDone = quizScores.length
  const avgQuizPct = quizDone ? Math.round(quizScores.reduce((s: number, r: any) => s + r.pct, 0) / quizDone) : 0

  // Week progress
  const weekStats = [1, 2, 3, 4].map(w => {
    const wd = WEEK_DATA[w as keyof typeof WEEK_DATA]
    const wTasks = [...wd.sf, ...wd.mc]
    const wDone = wTasks.filter((_, i) => {
      const track = i < wd.sf.length ? 'sf' : 'mc'
      const idx = i < wd.sf.length ? i : i - wd.sf.length
      return completedTasks.has(`w${w}-${track}-${idx}`)
    }).length
    return { week: w, done: wDone, total: wTasks.length, pct: Math.round((wDone / wTasks.length) * 100) }
  })

  const backlogCount = await getBacklogCount(supabase, user.id, startDate)
  const curWeek = Math.min(4, Math.max(1, Math.ceil(daysSinceStart / 7.5)))
  const quote = QUOTES[daysSinceStart % QUOTES.length]

  // Today's time
  const todaySummary = (summaryRes.data ?? []).find((r: any) => r.summary_date === new Date().toISOString().split('T')[0])
  const todayMins = todaySummary ? Math.round(todaySummary.total_seconds / 60) : 0

  return (
    <div className="p-7 max-w-5xl page-enter">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="font-display text-[24px] font-bold tracking-tight">Command Center 🚀</h1>
          <p className="text-muted-2 text-sm mt-1">
            {format(new Date(), 'EEEE, d MMMM yyyy')} · Day {daysSinceStart} of 30
          </p>
        </div>
        <Link href="/tasks" className="flex items-center gap-2 bg-amber text-bg-1 font-semibold text-sm px-4 py-2 rounded-lg hover:bg-amber/90 transition-all">
          Today's Tasks →
        </Link>
      </div>

      {/* Backlog alert */}
      {backlogCount > 0 && (
        <Link href="/backlog" className="flex items-center gap-3 bg-red/10 border border-red/30 rounded-lg px-4 py-3 mb-5 hover:bg-red/15 transition-all">
          <span className="text-red text-lg">⚠️</span>
          <div className="flex-1">
            <span className="text-red font-semibold text-sm">{backlogCount} item{backlogCount !== 1 ? 's' : ''} in backlog</span>
            <span className="text-muted-2 text-sm ml-2">— things that slipped. Clear them before they pile up.</span>
          </div>
          <span className="text-red text-sm font-mono">View →</span>
        </Link>
      )}

      {/* Stat cards */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        <StatCard label="Tasks Done" value={tasksDone} sub={`of ${totalTasks}`} color="text-amber" />
        <StatCard label="Quiz Score" value={quizDone ? avgQuizPct + '%' : '—'} sub={`${quizDone}/15 topics`} color="text-teal" />
        <StatCard label="Habits Today" value={habitsToday} sub="of 4" color="text-blue" />
        <StatCard label="Time Today" value={todayMins + 'm'} sub="on the app" color="text-purple" />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* Progress ring + week bars */}
        <div className="bg-bg-2 border border-border rounded-lg p-5">
          <div className="text-[11px] font-semibold text-muted-2 uppercase tracking-widest mb-4 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber inline-block" />
            Mission Progress
          </div>
          <div className="flex items-center gap-5 mb-5">
            <svg width="84" height="84" viewBox="0 0 84 84">
              <circle cx="42" cy="42" r="32" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="7" />
              <circle cx="42" cy="42" r="32" fill="none" stroke="#F5A623" strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray="201.06"
                strokeDashoffset={201.06 - (overallPct / 100) * 201.06}
                transform="rotate(-90 42 42)"
                style={{ transition: 'stroke-dashoffset 0.6s' }}
              />
            </svg>
            <div>
              <div className="font-display text-3xl font-bold text-amber">{overallPct}%</div>
              <div className="text-xs text-muted-2 mt-0.5">tasks completed</div>
              <div className="font-mono text-[10px] text-muted-3 mt-2 leading-6">
                Tasks: {tasksDone}/{totalTasks}<br />
                Quizzes: {quizDone}/15<br />
                Drills: {drillsDone}/30
              </div>
            </div>
          </div>
          {weekStats.map(w => (
            <div key={w.week} className="flex items-center gap-3 py-1.5 border-b border-border last:border-0">
              <span className="text-xs text-muted-2 w-14 flex-shrink-0">Week {w.week}</span>
              <div className="flex-1 h-1.5 bg-bg-3 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${w.pct}%`, background: ['#4A9EFF','#00C9A7','#F5A623','#FF5A5A'][w.week - 1] }}
                />
              </div>
              <span className="font-mono text-[10px] text-muted-3 w-8 text-right">{w.pct}%</span>
            </div>
          ))}
        </div>

        {/* Today's focus + quote */}
        <div className="bg-bg-2 border border-border rounded-lg p-5">
          <div className="text-[11px] font-semibold text-muted-2 uppercase tracking-widest mb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-teal inline-block" />
            Today's Focus
          </div>
          <div className="mb-1">
            <span className="text-[9px] font-semibold tracking-widest uppercase text-amber font-mono bg-amber/10 px-2 py-0.5 rounded-full border border-amber/20">
              Week {curWeek}
            </span>
          </div>
          <div className="font-display text-[15px] font-bold mt-2 mb-2">
            {WEEK_DATA[curWeek as keyof typeof WEEK_DATA].title}
          </div>
          <p className="text-xs text-muted-2 leading-relaxed mb-4">
            {WEEK_DATA[curWeek as keyof typeof WEEK_DATA].desc}
          </p>
          <div className="flex gap-2 flex-wrap mb-4">
            <span className="text-[9px] font-semibold tracking-wide uppercase px-2 py-1 rounded-full bg-blue/10 text-blue border border-blue/20">
              SF: {weekStats[curWeek-1]?.done ?? 0}/{weekStats[curWeek-1]?.total ?? 12}
            </span>
            <span className="text-[9px] font-semibold tracking-wide uppercase px-2 py-1 rounded-full bg-teal/10 text-teal border border-teal/20">
              MC: complete above to track
            </span>
          </div>
          <div className="border-t border-border pt-3 mt-auto">
            <div className="font-mono text-[9px] text-muted-3 mb-1.5 uppercase tracking-wider">Daily Reminder</div>
            <p className="text-xs text-muted-2 leading-relaxed italic">"{quote}"</p>
          </div>
        </div>
      </div>

      {/* Time heatmap */}
      <div className="bg-bg-2 border border-border rounded-lg p-5">
        <div className="text-[11px] font-semibold text-muted-2 uppercase tracking-widest mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-purple inline-block" />
          Time on App — Last 30 Days
        </div>
        <TimeHeatmap
          data={(summaryRes.data ?? []).map((r: any) => ({
            date: r.summary_date,
            minutes: Math.round(r.total_seconds / 60),
          }))}
          startDate={startDate}
        />
      </div>
    </div>
  )
}

function StatCard({ label, value, sub, color }: { label: string; value: string | number; sub: string; color: string }) {
  return (
    <div className="bg-bg-2 border border-border rounded-lg px-4 py-4">
      <div className="font-mono text-[9px] uppercase tracking-widest text-muted-3 mb-2">{label}</div>
      <div className={`font-display text-[26px] font-bold leading-none ${color}`}>{value}</div>
      <div className="text-[10px] text-muted-2 mt-1.5">{sub}</div>
    </div>
  )
}
