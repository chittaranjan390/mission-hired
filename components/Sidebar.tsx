import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { getBacklogCount } from '@/lib/backlog'
import SidebarClient from './SidebarClient'

export default async function Sidebar({ userId }: { userId: string }) {
  const supabase = await createClient()

  // Fetch user settings for start date + progress counts
  const [settingsRes, tasksRes, habitsRes, drillsRes, quizRes] = await Promise.all([
    supabase.from('user_settings').select('start_date').eq('user_id', userId).single(),
    supabase.from('task_completions').select('task_key', { count: 'exact', head: false }).eq('user_id', userId),
    supabase.from('habit_logs').select('id', { count: 'exact', head: false }).eq('user_id', userId).eq('log_date', new Date().toISOString().split('T')[0]),
    supabase.from('drill_logs').select('id', { count: 'exact', head: false }).eq('user_id', userId),
    supabase.from('quiz_scores').select('topic_id', { count: 'exact', head: false }).eq('user_id', userId),
  ])

  let startDate = settingsRes.data?.start_date
  if (!startDate) {
    // First login — create user settings
    startDate = new Date().toISOString().split('T')[0]
    await supabase.from('user_settings').upsert({ user_id: userId, start_date: startDate })
    // Seed default SCAR stories
    await supabase.from('scar_stories').upsert([
      { user_id: userId, story_order: 0, title: 'B2B Marketplace — Mindsprint' },
      { user_id: userId, story_order: 1, title: 'Vendor Data App — TCS ($300K)' },
      { user_id: userId, story_order: 2, title: 'IIM Placement Automation' },
    ])
  }

  const backlogCount = await getBacklogCount(supabase, userId, startDate)

  const daysSinceStart = Math.max(1, Math.min(30,
    Math.floor((Date.now() - new Date(startDate).getTime()) / 86400000) + 1
  ))

  const tasksDone = tasksRes.count ?? 0
  const totalTasks = 48 // 6 tasks × 2 tracks × 4 weeks
  const overallPct = Math.round((tasksDone / totalTasks) * 100)
  const habitsToday = habitsRes.count ?? 0
  const drillsDone = drillsRes.count ?? 0
  const quizDone = quizRes.count ?? 0

  return (
    <SidebarClient
      overallPct={overallPct}
      daysSinceStart={daysSinceStart}
      tasksDone={tasksDone}
      totalTasks={totalTasks}
      habitsToday={habitsToday}
      drillsDone={drillsDone}
      quizDone={quizDone}
      backlogCount={backlogCount}
    />
  )
}
