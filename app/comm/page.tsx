import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { DRILL_TOPICS } from '@/lib/data'
import CommClient from './CommClient'

export default async function CommPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const today = new Date().toISOString().split('T')[0]
  const settings = await supabase.from('user_settings').select('start_date').eq('user_id', user.id).single()
  const startDate = settings.data?.start_date ?? today

  const { data: drillLogs } = await supabase
    .from('drill_logs').select('log_date').eq('user_id', user.id)

  const completedDrills = new Set((drillLogs ?? []).map((r: any) => r.log_date))
  const daysSinceStart = Math.max(0, Math.floor((Date.now() - new Date(startDate).getTime()) / 86400000))
  const todayTopicIndex = daysSinceStart % DRILL_TOPICS.length

  return (
    <div className="p-7 max-w-5xl page-enter">
      <div className="mb-6">
        <h1 className="font-display text-[24px] font-bold tracking-tight">Communication Lab 🎙️</h1>
        <p className="text-muted-2 text-sm mt-1">30-day drill tracker + frameworks to fix your communication.</p>
      </div>
      <CommClient
        completedDrills={Array.from(completedDrills)}
        startDate={startDate}
        userId={user.id}
        todayTopicIndex={todayTopicIndex}
        drillTopics={DRILL_TOPICS}
      />
    </div>
  )
}
