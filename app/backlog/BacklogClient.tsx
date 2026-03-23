'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import type { BacklogItem } from '@/lib/backlog'

type Props = {
  items: (BacklogItem & { dateLabel: string })[]
  userId: string
}

const TYPE_CONFIG = {
  habit: { icon: '🌅', color: 'text-teal', bg: 'bg-teal/10 border-teal/20', label: 'Habit' },
  task:  { icon: '📅', color: 'text-blue',  bg: 'bg-blue/10 border-blue/20',  label: 'Task'  },
  drill: { icon: '🎙️', color: 'text-purple',bg: 'bg-purple/10 border-purple/20',label: 'Drill'},
}

export default function BacklogClient({ items: initialItems, userId }: Props) {
  const [items, setItems] = useState(initialItems)
  const [processing, setProcessing] = useState<Set<string>>(new Set())
  const supabase = createClient()
  const router = useRouter()

  async function complete(item: BacklogItem & { dateLabel: string }) {
    if (processing.has(item.key)) return
    setProcessing(prev => new Set(prev).add(item.key))

    try {
      if (item.type === 'habit' && item.habitId) {
        await supabase.from('habit_logs').upsert({
          user_id: userId,
          habit_id: item.habitId,
          log_date: item.missedDate,
        })
      } else if (item.type === 'task' && item.weekNumber !== undefined && item.track !== undefined && item.taskIndex !== undefined) {
        await supabase.from('task_completions').upsert({
          user_id: userId,
          task_key: `w${item.weekNumber}-${item.track}-${item.taskIndex}`,
        })
      } else if (item.type === 'drill') {
        await supabase.from('drill_logs').upsert({
          user_id: userId,
          log_date: item.missedDate,
        })
      }
      // Remove from view
      setItems(prev => prev.filter(i => i.key !== item.key))
    } finally {
      setProcessing(prev => { const s = new Set(prev); s.delete(item.key); return s })
    }
    router.refresh()
  }

  async function dismiss(item: BacklogItem & { dateLabel: string }) {
    if (processing.has(item.key)) return
    setProcessing(prev => new Set(prev).add(item.key))
    try {
      await supabase.from('backlog_dismissals').upsert({
        user_id: userId,
        item_key: item.key,
      })
      setItems(prev => prev.filter(i => i.key !== item.key))
    } finally {
      setProcessing(prev => { const s = new Set(prev); s.delete(item.key); return s })
    }
    router.refresh()
  }

  // Group by date
  const grouped: Record<string, typeof items> = {}
  for (const item of items) {
    const key = item.dateLabel
    if (!grouped[key]) grouped[key] = []
    grouped[key].push(item)
  }

  if (items.length === 0) {
    return (
      <div className="bg-bg-2 border border-border rounded-lg p-12 text-center">
        <div className="text-4xl mb-3">✅</div>
        <div className="font-display text-lg font-bold text-muted-1 mb-2">All cleared!</div>
        <p className="text-muted-2 text-sm">Great work — backlog is empty.</p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[11px] text-muted-3">{items.length} items remaining</span>
        <button
          onClick={async () => {
            for (const item of items) await dismiss(item)
          }}
          className="font-mono text-[10px] text-muted-3 hover:text-red border border-border hover:border-red/40 px-3 py-1.5 rounded-md transition-all"
        >
          Dismiss all
        </button>
      </div>

      {Object.entries(grouped).map(([dateLabel, groupItems]) => (
        <div key={dateLabel} className="mb-6">
          <div className="font-mono text-[10px] uppercase tracking-widest text-muted-3 mb-2 flex items-center gap-2">
            <span className="h-px flex-1 bg-border" />
            {dateLabel}
            <span className="h-px flex-1 bg-border" />
          </div>
          <div className="flex flex-col gap-2">
            {groupItems.map(item => {
              const cfg = TYPE_CONFIG[item.type]
              const busy = processing.has(item.key)
              return (
                <div key={item.key} className={`flex items-start gap-3 bg-bg-2 border border-border rounded-lg px-4 py-3 transition-all ${busy ? 'opacity-50' : ''}`}>
                  <span className="text-base mt-0.5">{cfg.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className={`text-[9px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full border ${cfg.bg} ${cfg.color}`}>
                        {cfg.label}{item.weekNumber ? ` · Week ${item.weekNumber}` : ''}
                        {item.track ? ` · ${item.track.toUpperCase()}` : ''}
                      </span>
                    </div>
                    <p className="text-sm text-muted-1 leading-snug">{item.label}</p>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <button
                      onClick={() => complete(item)}
                      disabled={busy}
                      className="text-[11px] font-semibold bg-teal/15 text-teal border border-teal/30 hover:bg-teal/25 px-3 py-1.5 rounded-md transition-all disabled:opacity-40"
                    >
                      ✓ Done
                    </button>
                    <button
                      onClick={() => dismiss(item)}
                      disabled={busy}
                      className="text-[11px] font-mono text-muted-3 hover:text-muted-1 border border-border hover:border-border-strong px-3 py-1.5 rounded-md transition-all disabled:opacity-40"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
