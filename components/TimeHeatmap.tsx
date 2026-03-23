'use client'
import { addDays, format, parseISO } from 'date-fns'

type Props = {
  data: { date: string; minutes: number }[]
  startDate: string
}

export default function TimeHeatmap({ data, startDate }: Props) {
  const lookup: Record<string, number> = {}
  for (const d of data) lookup[d.date] = d.minutes

  const today = new Date()
  const cells = Array.from({ length: 30 }, (_, i) => {
    const date = addDays(parseISO(startDate), i)
    const key = format(date, 'yyyy-MM-dd')
    const mins = lookup[key] ?? 0
    const isFuture = date > today
    const isToday = key === format(today, 'yyyy-MM-dd')
    return { key, date, mins, isFuture, isToday, day: i + 1 }
  })

  function cellColor(mins: number, isFuture: boolean) {
    if (isFuture) return 'rgba(255,255,255,0.03)'
    if (mins === 0) return 'rgba(255,255,255,0.06)'
    if (mins < 5) return 'rgba(245,166,35,0.2)'
    if (mins < 15) return 'rgba(245,166,35,0.4)'
    if (mins < 30) return 'rgba(245,166,35,0.65)'
    return '#F5A623'
  }

  const total = data.reduce((s, d) => s + d.minutes, 0)
  const avg = data.length ? Math.round(total / data.length) : 0
  const best = data.reduce((m, d) => Math.max(m, d.minutes), 0)

  return (
    <div>
      <div className="grid gap-1.5" style={{ gridTemplateColumns: 'repeat(10, 1fr)' }}>
        {cells.map(c => (
          <div
            key={c.key}
            title={`Day ${c.day}: ${c.isFuture ? 'future' : c.mins + ' min'}`}
            className="relative rounded-[5px] flex items-center justify-center cursor-default group transition-all"
            style={{
              aspectRatio: '1',
              background: cellColor(c.mins, c.isFuture),
              border: c.isToday ? '1px solid #F5A623' : '1px solid transparent',
            }}
          >
            <span className={`font-mono text-[9px] ${c.isFuture ? 'text-muted-3/40' : c.mins > 0 ? 'text-amber' : 'text-muted-3'}`}>
              {c.day}
            </span>
            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 bg-bg-4 border border-border-strong text-[10px] font-mono text-muted-1 px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
              {c.isFuture ? 'Future' : c.mins > 0 ? `${c.mins} min` : 'No activity'}
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-6 mt-3 text-[10px] font-mono text-muted-3">
        <span>Total: <span className="text-amber">{total}m</span></span>
        <span>Daily avg: <span className="text-amber">{avg}m</span></span>
        <span>Best day: <span className="text-amber">{best}m</span></span>
        <div className="ml-auto flex items-center gap-1.5">
          <span>Less</span>
          {['rgba(255,255,255,0.06)','rgba(245,166,35,0.2)','rgba(245,166,35,0.4)','rgba(245,166,35,0.65)','#F5A623'].map((c, i) => (
            <div key={i} className="w-3 h-3 rounded-[3px]" style={{ background: c }} />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  )
}
