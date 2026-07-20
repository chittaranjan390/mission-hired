'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { planRecommendation } from '@/lib/adaptivePlan'

type Activity = {
  tasksDone: number
  tasksTotal: number
  habitLogs: number
  habitTarget: number
  drills: number
  quizAvg: number | null
  hours: number
}

type Outcome = {
  id?: string
  week_number: number
  applications: number
  replies: number
  interviews: number
  offers: number
  reflection: string
}

type Props = {
  userId: string
  week: number
  activity: Activity
  outcomes: Outcome[]
}

const FIELDS: { key: keyof Outcome; label: string; hint: string }[] = [
  { key: 'applications', label: 'Applications sent', hint: 'incl. Naukri/LinkedIn/referrals' },
  { key: 'replies',      label: 'Replies received',  hint: 'recruiter or referral responses' },
  { key: 'interviews',   label: 'Interviews held',   hint: 'any round, any format' },
  { key: 'offers',       label: 'Offers',            hint: 'verbal counts' },
]

export default function ReviewClient({ userId, week, activity, outcomes }: Props) {
  const supabase = createClient()
  const existing = outcomes.find(o => o.week_number === week)

  const [form, setForm] = useState<Outcome>({
    week_number: week,
    applications: existing?.applications ?? 0,
    replies: existing?.replies ?? 0,
    interviews: existing?.interviews ?? 0,
    offers: existing?.offers ?? 0,
    reflection: existing?.reflection ?? '',
  })
  const [saved, setSaved] = useState(Boolean(existing))
  const [saving, setSaving] = useState(false)

  const setNum = (key: keyof Outcome, v: string) =>
    setForm(f => ({ ...f, [key]: Math.max(0, parseInt(v || '0', 10) || 0) }))

  async function save() {
    setSaving(true)
    await supabase.from('weekly_outcomes').upsert(
      { user_id: userId, ...form, updated_at: new Date().toISOString() },
      { onConflict: 'user_id,week_number' },
    )
    setSaving(false)
    setSaved(true)
  }

  const plan = saved ? planRecommendation(form) : null
  const pct = (a: number, b: number) => (b > 0 ? Math.round((100 * a) / b) : 0)

  return (
    <div className="space-y-6">
      {/* Effort retro (auto-generated) */}
      <div className="bg-bg-2 border border-border rounded-lg p-5">
        <div className="text-sm font-semibold mb-3">What you put in this week</div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { v: `${activity.tasksDone}/${activity.tasksTotal}`, l: 'Weekly tasks', warn: pct(activity.tasksDone, activity.tasksTotal) < 50 },
            { v: `${activity.habitLogs}/${activity.habitTarget}`, l: 'Habit checks', warn: pct(activity.habitLogs, activity.habitTarget) < 50 },
            { v: String(activity.drills), l: 'Speaking drills', warn: activity.drills < 3 },
            { v: activity.quizAvg === null ? '—' : `${activity.quizAvg}%`, l: 'Quiz average', warn: (activity.quizAvg ?? 100) < 60 },
            { v: `${activity.hours}h`, l: 'Tracked time', warn: false },
          ].map((s, i) => (
            <div key={i} className="rounded-lg border border-border bg-bg-3 p-3 text-center">
              <div className={`text-lg font-bold ${s.warn ? 'text-amber' : ''}`}>{s.v}</div>
              <div className="text-muted-2 text-[11px] mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Outcome check-in */}
      <div className="bg-bg-2 border border-border rounded-lg p-5">
        <div className="text-sm font-semibold mb-1">What came back</div>
        <p className="text-muted-2 text-xs mb-4">
          Four numbers, honest ones. This is what decides next week&apos;s plan.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
          {FIELDS.map(f => (
            <label key={f.key} className="block">
              <span className="text-xs text-muted-2 block mb-1">{f.label}</span>
              <input
                type="number" min={0}
                value={form[f.key] as number}
                onChange={e => setNum(f.key, e.target.value)}
                className="w-full rounded-lg border border-border bg-bg-3 px-3 py-2 text-sm"
              />
              <span className="text-[10px] text-muted-2 block mt-1">{f.hint}</span>
            </label>
          ))}
        </div>
        <label className="block mb-4">
          <span className="text-xs text-muted-2 block mb-1">One honest sentence about this week (optional)</span>
          <textarea
            value={form.reflection}
            onChange={e => setForm(f => ({ ...f, reflection: e.target.value }))}
            rows={2}
            className="w-full rounded-lg border border-border bg-bg-3 px-3 py-2 text-sm"
            placeholder="What actually got in the way / what finally clicked…"
          />
        </label>
        <button
          onClick={save}
          disabled={saving}
          className="rounded-lg bg-amber text-black font-semibold text-sm px-5 py-2.5 disabled:opacity-50"
        >
          {saving ? 'Saving…' : saved ? 'Update review' : 'Save review → get next week’s plan'}
        </button>
      </div>

      {/* Adaptive plan */}
      {plan && (
        <div className="bg-bg-2 border border-amber-border rounded-lg p-5">
          <div className="text-[11px] uppercase tracking-wide text-amber font-semibold mb-1">
            Next week&apos;s emphasis · {plan.focus}
          </div>
          <div className="text-base font-bold mb-1">{plan.headline}</div>
          <p className="text-muted-2 text-sm mb-4">{plan.why}</p>
          <ul className="space-y-2">
            {plan.actions.map((a, i) => (
              <li key={i} className="flex gap-2 text-sm">
                <span className="text-amber font-bold">{i + 1}.</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Trend across weeks */}
      {outcomes.length > 0 && (
        <div className="bg-bg-2 border border-border rounded-lg p-5">
          <div className="text-sm font-semibold mb-3">Funnel by week</div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-muted-2 text-xs text-left">
                  <th className="py-1 pr-4">Week</th>
                  <th className="py-1 pr-4">Applications</th>
                  <th className="py-1 pr-4">Replies</th>
                  <th className="py-1 pr-4">Interviews</th>
                  <th className="py-1 pr-4">Offers</th>
                </tr>
              </thead>
              <tbody>
                {outcomes.map(o => (
                  <tr key={o.week_number} className={o.week_number === week ? 'font-semibold' : ''}>
                    <td className="py-1 pr-4">W{o.week_number}</td>
                    <td className="py-1 pr-4">{o.applications}</td>
                    <td className="py-1 pr-4">{o.replies}</td>
                    <td className="py-1 pr-4">{o.interviews}</td>
                    <td className="py-1 pr-4">{o.offers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
