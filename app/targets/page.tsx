import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { SF_COMPANIES, MC_COMPANIES, STATUS_LABELS } from '@/lib/data'
import TargetsClient from './TargetsClient'

export default async function TargetsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data } = await supabase.from('company_status').select('company_id, status_index').eq('user_id', user.id)
  const statusMap: Record<string, number> = {}
  for (const r of (data ?? [])) statusMap[r.company_id] = r.status_index

  return (
    <div className="p-7 max-w-5xl page-enter">
      <div className="mb-6">
        <h1 className="font-display text-[24px] font-bold tracking-tight">Target Companies 🎯</h1>
        <p className="text-muted-2 text-sm mt-1">Click the status badge to cycle: Target → Applied → Interview → Offer → Rejected</p>
      </div>
      <TargetsClient sfCompanies={SF_COMPANIES} mcCompanies={MC_COMPANIES}
        statusLabels={STATUS_LABELS} statusMap={statusMap} userId={user.id} />
    </div>
  )
}
