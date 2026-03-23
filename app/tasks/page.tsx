import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { WEEK_DATA } from '@/lib/data'
import TasksClient from './TasksClient'

export default async function TasksPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data: taskRows } = await supabase
    .from('task_completions').select('task_key').eq('user_id', user.id)

  const completedKeys = new Set((taskRows ?? []).map((r: any) => r.task_key))

  return (
    <div className="p-7 max-w-5xl page-enter">
      <div className="mb-6">
        <h1 className="font-display text-[24px] font-bold tracking-tight">Weekly Tasks 📅</h1>
        <p className="text-muted-2 text-sm mt-1">Check off tasks as you complete them. All progress is saved instantly.</p>
      </div>
      <TasksClient completedKeys={Array.from(completedKeys)} userId={user.id} weekData={WEEK_DATA} />
    </div>
  )
}
