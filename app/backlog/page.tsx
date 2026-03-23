import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { computeBacklog, missedDateLabel } from '@/lib/backlog'
import BacklogClient from './BacklogClient'

export default async function BacklogPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const settings = await supabase
    .from('user_settings').select('start_date').eq('user_id', user.id).single()
  const startDate = settings.data?.start_date ?? new Date().toISOString().split('T')[0]

  const items = await computeBacklog(supabase, user.id, startDate)

  return (
    <div className="p-7 max-w-3xl page-enter">
      <div className="mb-6">
        <h1 className="font-display text-[24px] font-bold tracking-tight">Backlog ⚠️</h1>
        <p className="text-muted-2 text-sm mt-1">
          Things that slipped. Complete them here or dismiss to clear.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="bg-bg-2 border border-border rounded-lg p-12 text-center">
          <div className="text-4xl mb-3">✅</div>
          <div className="font-display text-lg font-bold text-muted-1 mb-2">Backlog is clear!</div>
          <p className="text-muted-2 text-sm">You're up to date. Keep the streak going.</p>
        </div>
      ) : (
        <BacklogClient items={items.map(i => ({ ...i, dateLabel: missedDateLabel(i.missedDate) }))} userId={user.id} />
      )}
    </div>
  )
}
