'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

type Company = { id: string; name: string; role: string; note: string; color: string }
type Props = { sfCompanies: readonly Company[]; mcCompanies: readonly Company[]; statusLabels: readonly string[]; statusMap: Record<string, number>; userId: string }

const STATUS_COLORS = ['text-muted-3', 'text-blue', 'text-amber', 'text-teal', 'text-red']
const STATUS_BG = ['bg-bg-3', 'bg-blue/10 border-blue/20', 'bg-amber/10 border-amber/20', 'bg-teal/10 border-teal/20', 'bg-red/10 border-red/20']

export default function TargetsClient({ sfCompanies, mcCompanies, statusLabels, statusMap: initial, userId }: Props) {
  const [statuses, setStatuses] = useState(initial)
  const supabase = createClient()

  async function cycle(id: string) {
    const cur = statuses[id] ?? 0
    const next = (cur + 1) % statusLabels.length
    setStatuses(prev => ({ ...prev, [id]: next }))
    await supabase.from('company_status').upsert({ user_id: userId, company_id: id, status_index: next })
  }

  function renderGroup(companies: readonly Company[], title: string, color: string) {
    return (
      <div>
        <div className="text-[11px] font-semibold text-muted-2 uppercase tracking-widest mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: color }} />{title}
        </div>
        {companies.map(c => {
          const si = statuses[c.id] ?? 0
          return (
            <div key={c.id} className="flex items-start gap-3 bg-bg-2 border border-border hover:border-border-strong rounded-lg p-4 mb-3 transition-all">
              <div className="w-8 h-8 rounded-lg bg-bg-3 border border-border grid place-items-center font-display text-[10px] font-bold flex-shrink-0"
                style={{ color: c.color }}>{c.id}</div>
              <div className="flex-1">
                <div className="font-semibold text-[13px] mb-0.5">{c.name}</div>
                <div className="text-[10px] text-muted-2 mb-1.5">{c.role}</div>
                <div className="text-[11px] text-muted-3 leading-relaxed mb-3">{c.note}</div>
                <button onClick={() => cycle(c.id)}
                  className={`font-mono text-[10px] px-3 py-1.5 rounded-full border transition-all ${STATUS_BG[si]} ${STATUS_COLORS[si]}`}>
                  {statusLabels[si]}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-6">
      {renderGroup(sfCompanies, 'Salesforce Consulting', '#4A9EFF')}
      {renderGroup(mcCompanies, 'Management Consulting', '#00C9A7')}
    </div>
  )
}
