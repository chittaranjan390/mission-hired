'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { addDays, format, parseISO } from 'date-fns'

type Props = {
  completedDrills: string[]
  startDate: string
  userId: string
  todayTopicIndex: number
  drillTopics: readonly string[]
}

const FW = [
  { t: 'BLUF', f: 'Bottom Line Up Front', steps: [['1','Lead with the result. Conclusion first. Not "So I was looking at the data…" — the outcome first.'],['2','Then context. Only after the punchline do you explain how you got there.'],['3','End with the ask. What do you want them to do, think, or decide?']] },
  { t: 'SCAR', f: 'Situation → Challenge → Action → Result', steps: [['S','Situation: 1 sentence. Set the scene fast.'],['C','Challenge: The specific problem YOU had to solve.'],['A','Action: YOUR specific actions — "I designed", "I built". Most time here.'],['R','Result: Quantify always. $300K, 50% improvement, 3,600 projects.']] },
  { t: 'So What?', f: "The Consultant's Internal Filter", steps: [['→','After every sentence ask: "so what?" If the next sentence doesn\'t answer it, cut it.'],['→','Consultants speak in conclusions: Insight → Implication → Recommendation.'],['→','Test: Can you say your answer in 1 sentence? If not, study it more.']] },
  { t: '3-Second Rule', f: 'Pause Before You Speak', steps: [['1','Question ends. You feel urgency to respond — resist it completely.'],['2','Wait 3 seconds. Silently structure: point 1, point 2, point 3.'],['3','Speak from structure. Perceived as maturity. Senior leaders do this.']] },
]

const ELIMINATE = ['basically','like (filler)','you know','um / uh','so yeah','kind of / sort of']
const ADOPT = ['Pause instead of "um"','Slow down by 20%','Use interviewer\'s name','Signpost: "There are 3 things…"','End clearly: "That\'s my answer."']

export default function CommClient({ completedDrills, startDate, userId, todayTopicIndex, drillTopics }: Props) {
  const [done, setDone] = useState(new Set(completedDrills))
  const [topicIdx, setTopicIdx] = useState(todayTopicIndex)
  const supabase = createClient()

  const today = format(new Date(), 'yyyy-MM-dd')

  async function toggleDrill(date: string) {
    const nowDone = !done.has(date)
    setDone(prev => { const s = new Set(prev); nowDone ? s.add(date) : s.delete(date); return s })
    if (nowDone) {
      await supabase.from('drill_logs').upsert({ user_id: userId, log_date: date, topic: drillTopics[topicIdx] })
    } else {
      await supabase.from('drill_logs').delete().eq('user_id', userId).eq('log_date', date)
    }
  }

  const start = parseISO(startDate)
  const cells = Array.from({ length: 30 }, (_, i) => {
    const date = addDays(start, i)
    const key = format(date, 'yyyy-MM-dd')
    const isFuture = date > new Date()
    return { key, day: i + 1, isDone: done.has(key), isToday: key === today, isFuture }
  })

  return (
    <div>
      <div className="grid grid-cols-2 gap-4 mb-6">
        {/* Calendar */}
        <div className="bg-bg-2 border border-border rounded-lg p-5">
          <div className="text-[11px] font-semibold text-muted-2 uppercase tracking-widest mb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber inline-block" />30-Day Drill Calendar
          </div>
          <p className="text-xs text-muted-2 mb-3">Click a day to mark your 2-min speaking drill done.</p>
          <div className="grid gap-1.5" style={{ gridTemplateColumns: 'repeat(10,1fr)' }}>
            {cells.map(c => (
              <div key={c.key}
                onClick={() => !c.isFuture && toggleDrill(c.key)}
                className={`aspect-square rounded-[5px] flex items-center justify-center font-mono text-[10px] transition-all
                  ${c.isFuture ? 'opacity-30 cursor-default' : 'cursor-pointer'}
                  ${c.isDone ? 'bg-teal/15 border border-teal/30 text-teal' : ''}
                  ${c.isToday && !c.isDone ? 'border border-amber text-amber bg-transparent' : ''}
                  ${c.isToday && c.isDone ? 'bg-amber/15 border border-amber text-amber' : ''}
                  ${!c.isDone && !c.isToday ? 'bg-bg-3 border border-border text-muted-3' : ''}
                `}
              >{c.day}</div>
            ))}
          </div>
          <div className="flex gap-4 mt-3 text-[10px] font-mono text-muted-3">
            <span>🟩 Done</span><span>🔶 Today</span><span>⬜ Upcoming</span>
          </div>
        </div>
        {/* Today's drill */}
        <div className="bg-bg-2 border border-border rounded-lg p-5">
          <div className="text-[11px] font-semibold text-muted-2 uppercase tracking-widest mb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-teal inline-block" />Today's Drill Prompt
          </div>
          <p className="text-xs text-muted-2 mb-3 leading-relaxed">Set a 2-min timer. Speak on the topic. No notes. Record it. Review tomorrow.</p>
          <div className="bg-bg-3 border border-border rounded-lg p-4 mb-4">
            <div className="font-mono text-[9px] text-muted-3 uppercase tracking-widest mb-2">TODAY'S TOPIC</div>
            <p className="font-display text-[14px] font-semibold leading-snug">{drillTopics[topicIdx % drillTopics.length]}</p>
          </div>
          <div className="flex gap-2 flex-wrap mb-3">
            <button onClick={() => toggleDrill(today)}
              className={`text-[12px] font-semibold px-4 py-2 rounded-lg transition-all
                ${done.has(today) ? 'bg-teal/20 text-teal border border-teal/30' : 'bg-amber text-bg-1 hover:bg-amber/90'}`}>
              {done.has(today) ? '✓ Done Today' : '✓ Mark Done Today'}
            </button>
            <button onClick={() => setTopicIdx(i => (i + 1) % drillTopics.length)}
              className="text-[12px] border border-border text-muted-2 hover:text-muted-1 hover:border-border-strong px-4 py-2 rounded-lg transition-all">
              ↻ New Topic
            </button>
          </div>
          <div className="font-mono text-[10px] text-muted-3">Done: <span className="text-teal">{done.size}</span>/30 days</div>
        </div>
      </div>

      {/* Frameworks */}
      <div className="text-[11px] font-semibold text-muted-2 uppercase tracking-widest mb-3 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-blue inline-block" />Frameworks
      </div>
      <div className="grid grid-cols-2 gap-4 mb-5">
        {FW.map(fw => (
          <div key={fw.t} className="bg-bg-3 border border-border rounded-lg p-4">
            <div className="font-display text-[13px] font-bold text-amber mb-0.5">{fw.t}</div>
            <div className="font-mono text-[10px] text-muted-3 mb-3">{fw.f}</div>
            {fw.steps.map(([l, b]) => (
              <div key={l} className="flex gap-2 py-1.5 text-xs border-b border-border last:border-0">
                <span className="font-mono text-amber font-bold w-4 flex-shrink-0">{l}</span>
                <span className="text-muted-2 leading-relaxed" dangerouslySetInnerHTML={{ __html: b }} />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Eliminate / Adopt */}
      <div className="bg-bg-2 border border-border rounded-lg p-5">
        <div className="text-[11px] font-semibold text-muted-2 uppercase tracking-widest mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-red inline-block" />Eliminate vs Adopt
        </div>
        <div className="flex flex-wrap gap-2">
          {ELIMINATE.map(w => <span key={w} className="text-[10px] font-semibold px-2 py-1 rounded-full bg-red/10 text-red border border-red/20">❌ "{w}"</span>)}
          {ADOPT.map(w => <span key={w} className="text-[10px] font-semibold px-2 py-1 rounded-full bg-teal/10 text-teal border border-teal/20">✓ {w}</span>)}
        </div>
      </div>
    </div>
  )
}
