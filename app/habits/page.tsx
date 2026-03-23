import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { HABITS } from '@/lib/data'
import HabitsClient from './HabitsClient'

export default async function HabitsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const today = new Date().toISOString().split('T')[0]
  const { data: todayLogs } = await supabase
    .from('habit_logs').select('habit_id')
    .eq('user_id', user.id).eq('log_date', today)

  // Get last 30 days for streaks
  const { data: allLogs } = await supabase
    .from('habit_logs').select('habit_id, log_date')
    .eq('user_id', user.id)
    .gte('log_date', new Date(Date.now() - 30 * 86400000).toISOString().split('T')[0])

  const completedToday = new Set((todayLogs ?? []).map((r: any) => r.habit_id))

  // Compute streaks
  const streaks: Record<string, number> = {}
  for (const habit of HABITS) {
    let streak = 0
    const d = new Date()
    for (let i = 0; i < 30; i++) {
      const dateStr = d.toISOString().split('T')[0]
      const found = (allLogs ?? []).find((r: any) => r.habit_id === habit.id && r.log_date === dateStr)
      if (found) { streak++; d.setDate(d.getDate() - 1) }
      else break
    }
    streaks[habit.id] = streak
  }

  return (
    <div className="p-7 max-w-4xl page-enter">
      <div className="mb-6">
        <h1 className="font-display text-[24px] font-bold tracking-tight">Daily Habits 🌅</h1>
        <p className="text-muted-2 text-sm mt-1">Non-negotiables. Every single day. Resets at midnight.</p>
      </div>
      <HabitsClient
        habits={HABITS}
        completedToday={Array.from(completedToday)}
        streaks={streaks}
        userId={user.id}
        today={today}
      />
    </div>
  )
}
