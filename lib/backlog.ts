import { SupabaseClient } from '@supabase/supabase-js'
import { HABITS, WEEK_DATA } from './data'
import { format, subDays, differenceInDays, parseISO, startOfDay } from 'date-fns'

export type BacklogItem = {
  key: string
  type: 'habit' | 'task' | 'drill'
  label: string
  missedDate: string      // YYYY-MM-DD — the day/week this was due
  weekNumber?: number     // for tasks
  track?: 'sf' | 'mc'    // for tasks
  taskIndex?: number      // for tasks
  habitId?: string        // for habits
}

/**
 * Compute all backlog items for a user.
 * Backlog = things that should have been done but weren't,
 * minus anything the user has already dismissed.
 */
export async function computeBacklog(
  supabase: SupabaseClient,
  userId: string,
  startDate: string
): Promise<BacklogItem[]> {
  const start = parseISO(startDate)
  const now = new Date()
  const daysSinceStart = differenceInDays(startOfDay(now), startOfDay(start))

  if (daysSinceStart <= 0) return []

  // Fetch all existing records in parallel
  const [habitsRes, tasksRes, drillsRes, dismissRes] = await Promise.all([
    supabase.from('habit_logs').select('habit_id, log_date').eq('user_id', userId),
    supabase.from('task_completions').select('task_key').eq('user_id', userId),
    supabase.from('drill_logs').select('log_date').eq('user_id', userId),
    supabase.from('backlog_dismissals').select('item_key').eq('user_id', userId),
  ])

  const completedHabits = new Set(
    (habitsRes.data || []).map((r: any) => `${r.habit_id}::${r.log_date}`)
  )
  const completedTasks = new Set((tasksRes.data || []).map((r: any) => r.task_key))
  const completedDrills = new Set((drillsRes.data || []).map((r: any) => r.log_date))
  const dismissed = new Set((dismissRes.data || []).map((r: any) => r.item_key))

  const items: BacklogItem[] = []
  const today = format(now, 'yyyy-MM-dd')

  // ── MISSED HABITS ──────────────────────────────────────────
  // Check every past day (not today) within the 30-day window
  const daysToCheck = Math.min(daysSinceStart, 29) // up to 29 past days
  for (let d = 1; d <= daysToCheck; d++) {
    const date = format(subDays(now, d), 'yyyy-MM-dd')
    for (const habit of HABITS) {
      const completionKey = `${habit.id}::${date}`
      const dismissKey = `habit-${habit.id}-${date}`
      if (!completedHabits.has(completionKey) && !dismissed.has(dismissKey)) {
        items.push({
          key: dismissKey,
          type: 'habit',
          label: habit.label,
          missedDate: date,
          habitId: habit.id,
        })
      }
    }
  }

  // ── MISSED DRILLS ──────────────────────────────────────────
  for (let d = 1; d <= daysToCheck; d++) {
    const date = format(subDays(now, d), 'yyyy-MM-dd')
    const dismissKey = `drill-${date}`
    if (!completedDrills.has(date) && !dismissed.has(dismissKey)) {
      items.push({
        key: dismissKey,
        type: 'drill',
        label: '🎙️ Speaking drill',
        missedDate: date,
      })
    }
  }

  // ── OVERDUE TASKS ──────────────────────────────────────────
  // A task is overdue if its week has fully passed
  // Week 1: days 1-7, Week 2: days 8-14, Week 3: days 15-21, Week 4: days 22-28
  const completedWeek = Math.floor(daysSinceStart / 7) // weeks fully completed

  for (let w = 1; w <= Math.min(completedWeek, 4); w++) {
    const weekData = WEEK_DATA[w as keyof typeof WEEK_DATA]
    for (const track of ['sf', 'mc'] as const) {
      const tasks = weekData[track] as readonly string[]
      tasks.forEach((taskLabel, idx) => {
        const taskKey = `w${w}-${track}-${idx}`
        const dismissKey = `task-${taskKey}`
        if (!completedTasks.has(taskKey) && !dismissed.has(dismissKey)) {
          items.push({
            key: dismissKey,
            type: 'task',
            label: taskLabel,
            missedDate: format(subDays(now, (completedWeek - w + 1) * 7), 'yyyy-MM-dd'),
            weekNumber: w,
            track,
            taskIndex: idx,
          })
        }
      })
    }
  }

  // Sort: most recent missed date first, then by type
  return items.sort((a, b) => {
    if (b.missedDate !== a.missedDate) return b.missedDate.localeCompare(a.missedDate)
    const typeOrder = { task: 0, habit: 1, drill: 2 }
    return typeOrder[a.type] - typeOrder[b.type]
  })
}

/** Count only — used for the sidebar badge */
export async function getBacklogCount(
  supabase: SupabaseClient,
  userId: string,
  startDate: string
): Promise<number> {
  const items = await computeBacklog(supabase, userId, startDate)
  return items.length
}

/** Human-readable date label */
export function missedDateLabel(dateStr: string): string {
  const date = parseISO(dateStr)
  const now = new Date()
  const diff = differenceInDays(startOfDay(now), startOfDay(date))
  if (diff === 1) return 'Yesterday'
  if (diff <= 7) return `${diff} days ago`
  return format(date, 'dd MMM')
}
