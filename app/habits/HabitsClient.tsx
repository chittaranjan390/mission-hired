'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

type Habit = { id: string; label: string; sub: string }
type Props = { habits: readonly Habit[]; completedToday: string[]; streaks: Record<string, number>; userId: string; today: string }

const WHY = [
  { icon: '🎙️', title: 'Record & Review (2 min)', body: 'Your brain normalises your own voice faster than you expect. After 7 days of watching yourself, you self-correct filler words without thinking. The discomfort IS the training.' },
  { icon: '📖', title: 'Industry Reading', body: 'Interviewers ask trend questions cold. Candidates who read daily answer confidently. Target: 1 article from HBR, ET, or McKinsey Insights daily.' },
  { icon: '🧩', title: '1 Case Framework / Day', body: '20 min/day × 30 days = 600 minutes of deliberate practice. Case interviews reward speed and structure — this becomes automatic only through repetition.' },
  { icon: '🌐', title: 'LinkedIn Outreach', body: '1 connection/day = 30 warm contacts in 30 days. Alumni warm intros are 3–5× more likely to lead to interviews than cold applies. Don\'t skip this.' },
]

export default function HabitsClient({ habits, completedToday, streaks: initialStreaks, userId, today }: Props) {
  const [done, setDone] = useState(new Set(completedToday))
  const [streaks, setStreaks] = useState(initialStreaks)
  const supabase = createClient()

  async function toggle(id: string) {
    const nowDone = !done.has(id)
    setDone(prev => { const s = new Set(prev); nowDone ? s.add(id) : s.delete(id); return s })
    if (nowDone) {
      await supabase.from('habit_logs').upsert({ user_id: userId, habit_id: id, log_date: today })
      setStreaks(prev => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }))
    } else {
      await supabase.from('habit_logs').delete().eq('user_id', userId).eq('habit_id', id).eq('log_date', today)
      setStreaks(prev => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 1) - 1) }))
    }
  }

  return (
    <div className="grid grid-cols-2 gap-5">
      <div>
        <div className="text-[11px] font-semibold text-muted-2 uppercase tracking-widest mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-amber inline-block" />Today's Checklist
        </div>
        {habits.map(h => {
          const isDone = done.has(h.id)
          return (
            <div key={h.id} onClick={() => toggle(h.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg border cursor-pointer transition-all mb-2
                ${isDone ? 'border-teal/30 bg-teal/5' : 'border-border bg-bg-3 hover:border-border-strong'}`}
            >
              <div className={`w-[18px] h-[18px] rounded-[5px] border grid place-items-center flex-shrink-0 transition-all
                ${isDone ? 'bg-teal border-teal' : 'border-border-strong'}`}>
                {isDone && <span className="text-bg-1 text-[9px] font-bold">✓</span>}
              </div>
              <div className="flex-1">
                <div className="text-[13px] font-medium">{h.label}</div>
                <div className="text-[10px] text-muted-3 mt-0.5">{h.sub}</div>
              </div>
              <div className="font-mono text-[10px] text-amber">{streaks[h.id] ?? 0}d</div>
            </div>
          )
        })}
        <div className="font-mono text-[9px] text-muted-3 mt-2">
          {done.size}/4 done today · Streaks reset if you miss a day
        </div>
      </div>
      <div>
        <div className="text-[11px] font-semibold text-muted-2 uppercase tracking-widest mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-blue inline-block" />Why These Work
        </div>
        {WHY.map((w, i) => (
          <div key={i} className="bg-bg-3 border border-border rounded-lg p-4 mb-3">
            <div className="font-display text-[13px] font-bold mb-2">{w.icon} {w.title}</div>
            <p className="text-[12px] text-muted-2 leading-relaxed">{w.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
