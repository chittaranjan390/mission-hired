'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

type Props = {
  completedKeys: string[]
  userId: string
  weekData: any
}

export default function TasksClient({ completedKeys, userId, weekData }: Props) {
  const [done, setDone] = useState(new Set(completedKeys))
  const [week, setWeek] = useState(1)
  const supabase = createClient()

  async function toggle(key: string) {
    const nowDone = !done.has(key)
    setDone(prev => { const s = new Set(prev); nowDone ? s.add(key) : s.delete(key); return s })
    if (nowDone) {
      await supabase.from('task_completions').upsert({ user_id: userId, task_key: key })
    } else {
      await supabase.from('task_completions').delete().eq('user_id', userId).eq('task_key', key)
    }
  }

  const wd = weekData[week]
  const sfDone = wd.sf.filter((_: any, i: number) => done.has(`w${week}-sf-${i}`)).length
  const mcDone = wd.mc.filter((_: any, i: number) => done.has(`w${week}-mc-${i}`)).length

  return (
    <div>
      {/* Week tabs */}
      <div className="flex gap-1.5 p-1.5 bg-bg-2 border border-border rounded-lg mb-5">
        {[1,2,3,4].map(w => {
          const wd2 = weekData[w]
          const t = wd2.sf.length + wd2.mc.length
          const d = [...wd2.sf.map((_: any, i: number) => done.has(`w${w}-sf-${i}`)),
                      ...wd2.mc.map((_: any, i: number) => done.has(`w${w}-mc-${i}`))].filter(Boolean).length
          return (
            <button key={w} onClick={() => setWeek(w)}
              className={`flex-1 py-2 rounded-[6px] text-center transition-all
                ${week === w ? 'bg-amber text-bg-1 font-bold' : 'text-muted-2 hover:bg-bg-3 hover:text-muted-1'}`}
            >
              <div className="font-display text-[11px] font-semibold">Week {w}</div>
              <div className="text-[9px] opacity-75 mt-0.5">{['Foundation','Build','Practice','Execute'][w-1]}</div>
              <div className={`text-[9px] font-mono mt-0.5 ${week === w ? 'text-bg-1/70' : 'text-muted-3'}`}>{d}/{t}</div>
            </button>
          )
        })}
      </div>

      {/* Week description */}
      <div className="text-sm text-muted-2 bg-bg-3 border-l-2 border-amber rounded-r-lg px-4 py-3 mb-5 leading-relaxed">
        {wd.desc}
      </div>

      {/* Two-col task grid */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <TrackPanel title="Salesforce Consulting" color="text-blue" bg="bg-blue/10 border-blue/20"
          tasks={wd.sf} prefix={`w${week}-sf`} done={done} onToggle={toggle}
          count={sfDone} />
        <TrackPanel title="Management Consulting" color="text-teal" bg="bg-teal/10 border-teal/20"
          tasks={wd.mc} prefix={`w${week}-mc`} done={done} onToggle={toggle}
          count={mcDone} />
      </div>

      {/* Daily non-negotiables */}
      <div className="bg-bg-3 border border-border rounded-lg p-4">
        <div className="font-mono text-[9px] uppercase tracking-widest text-muted-3 mb-3">
          Daily Non-Negotiables — Week {week}
        </div>
        {wd.daily.map((item: string, i: number) => (
          <div key={i} className="flex gap-2 py-1.5 text-sm text-muted-2 border-b border-border last:border-0">
            <span className="w-1.5 h-1.5 rounded-full bg-amber mt-2 flex-shrink-0" />
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}

function TrackPanel({ title, color, bg, tasks, prefix, done, onToggle, count }: any) {
  return (
    <div className="bg-bg-2 border border-border rounded-lg p-4">
      <div className="flex items-center gap-2 mb-3 pb-3 border-b border-border">
        <span className={`text-[9px] font-semibold tracking-wider uppercase px-2 py-1 rounded-full border ${bg} ${color}`}>
          {title}
        </span>
        <span className="ml-auto font-mono text-[10px] text-muted-3">{count}/{tasks.length}</span>
      </div>
      {tasks.map((task: string, i: number) => {
        const key = `${prefix}-${i}`
        const isDone = done.has(key)
        return (
          <div key={key} onClick={() => onToggle(key)}
            className="flex items-start gap-2.5 py-2 px-1 border-b border-border last:border-0 cursor-pointer hover:bg-bg-3 rounded-md transition-all -mx-1"
          >
            <div className={`w-4 h-4 rounded-[4px] border flex-shrink-0 mt-0.5 grid place-items-center transition-all
              ${isDone ? 'bg-teal border-teal' : 'border-border-strong'}`}>
              {isDone && <span className="text-bg-1 text-[9px] font-bold">✓</span>}
            </div>
            <span className={`text-[12.5px] leading-relaxed transition-all ${isDone ? 'text-muted-3 line-through' : 'text-muted-1'}`}>
              {task}
            </span>
          </div>
        )
      })}
    </div>
  )
}
