'use client'
import { useState, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'

type Props = { debrief: string; insights: string; wins: string; userId: string }

export default function NotesClient({ debrief: d0, insights: i0, wins: w0, userId }: Props) {
  const [vals, setVals] = useState({ debrief: d0, insights: i0, wins: w0 })
  const [savedAt, setSavedAt] = useState<string | null>(null)
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({})
  const supabase = createClient()

  async function update(type: string, value: string) {
    setVals(prev => ({ ...prev, [type]: value }))
    clearTimeout(timers.current[type])
    timers.current[type] = setTimeout(async () => {
      await supabase.from('notes').upsert({ user_id: userId, note_type: type, content: value, updated_at: new Date().toISOString() })
      setSavedAt(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }))
    }, 800)
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-5">
        {/* Debrief */}
        <div>
          <div className="text-[11px] font-semibold text-muted-2 uppercase tracking-widest mb-2 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber inline-block" />Interview Debrief Log
          </div>
          <textarea
            className="w-full bg-bg-3 border border-border focus:border-amber rounded-lg px-4 py-3 text-[13px] text-muted-1 resize-none outline-none transition-colors leading-relaxed"
            style={{ minHeight: 320 }}
            placeholder={`Date · Company · Role\nWhat went well:\nWhat to fix:\nFollow-up action:\n────\n`}
            value={vals.debrief}
            onChange={e => update('debrief', e.target.value)}
          />
        </div>

        <div>
          {/* Insights */}
          <div className="text-[11px] font-semibold text-muted-2 uppercase tracking-widest mb-2 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-teal inline-block" />Key Insights & Learnings
          </div>
          <textarea
            className="w-full bg-bg-3 border border-border focus:border-amber rounded-lg px-4 py-3 text-[13px] text-muted-1 resize-none outline-none transition-colors leading-relaxed"
            style={{ minHeight: 180 }}
            placeholder={`Frameworks to revisit…\nPatterns I'm noticing…\nThings to get better at…`}
            value={vals.insights}
            onChange={e => update('insights', e.target.value)}
          />

          {/* Wins */}
          <div className="text-[11px] font-semibold text-muted-2 uppercase tracking-widest mt-4 mb-2 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue inline-block" />Weekly Wins
          </div>
          <textarea
            className="w-full bg-bg-3 border border-border focus:border-amber rounded-lg px-4 py-3 text-[13px] text-muted-1 resize-none outline-none transition-colors leading-relaxed"
            style={{ minHeight: 130 }}
            placeholder={`Wins this week…\nPositive feedback received…\nConnections made…`}
            value={vals.wins}
            onChange={e => update('wins', e.target.value)}
          />
        </div>
      </div>

      <div className="font-mono text-[9px] text-muted-3 mt-2">
        {savedAt ? `✓ Saved at ${savedAt}` : 'Start typing — saves automatically'}
      </div>
    </div>
  )
}
