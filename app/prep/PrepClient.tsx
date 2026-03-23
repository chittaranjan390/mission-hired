'use client'
import { useState, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'

type Story = { id: string; story_order: number; title: string; situation: string; challenge: string; action: string; result: string }
type Props = { stories: Story[]; userId: string }

const SHARP_QUESTIONS = [
  "What does success look like for someone in this role in the first 90 days?",
  "What's the biggest challenge this team is facing that I'd be walking into?",
  "How has this role evolved over the past 2 years, and where do you see it going?",
  "What separates the people who thrive here from those who don't?",
  "What excites you most about where this practice is heading in the next 2–3 years?",
]

const FRAMEWORKS = [
  {
    title: 'Profitability', full: 'Revenue − Cost = Profit',
    steps: [['↓', '<strong>Revenue drop?</strong> → Volume × Price. Volume: market size, share. Price: segments, mix.'], ['↓', '<strong>Cost increase?</strong> → Fixed (rent, salaries) vs Variable (COGS). Which? Why?']],
  },
  {
    title: 'Market Entry', full: 'Should we enter this market?',
    steps: [['1', '<strong>Market:</strong> Size, growth, profitability, competition.'], ['2', '<strong>Capabilities:</strong> Assets, skills, cost structure to compete?'], ['3', '<strong>Entry strategy:</strong> Build, buy, partner. Timeline, investment, risks.']],
  },
  {
    title: 'Guesstimation', full: 'Market sizing / estimation',
    steps: [['1', '<strong>Clarify & define</strong> the metric you\'re estimating.'], ['2', '<strong>Segment</strong> into manageable chunks.'], ['3', '<strong>Estimate each chunk</strong> using known anchors. Round aggressively.'], ['4', '<strong>Sanity check.</strong> Does the number feel right?']],
  },
  {
    title: 'M&A Framework', full: 'Acquire, merge, or partner?',
    steps: [['1', '<strong>Strategic rationale:</strong> Does this acquisition advance our strategy?'], ['2', '<strong>Synergies:</strong> Revenue + cost synergies — quantify both.'], ['3', '<strong>Valuation:</strong> Is price justified by synergy NPV?'], ['4', '<strong>Integration risk:</strong> People, systems, culture.']],
  },
]

export default function PrepClient({ stories: initialStories, userId }: Props) {
  const [stories, setStories] = useState(initialStories)
  const supabase = createClient()
  const saveTimers = useRef<Record<string, ReturnType<typeof setTimeout>>>({})

  async function updateField(storyId: string, field: string, value: string) {
    setStories(prev => prev.map(s => s.id === storyId ? { ...s, [field]: value } : s))
    clearTimeout(saveTimers.current[storyId + field])
    saveTimers.current[storyId + field] = setTimeout(async () => {
      await supabase.from('scar_stories').update({ [field]: value, updated_at: new Date().toISOString() })
        .eq('id', storyId).eq('user_id', userId)
    }, 800)
  }

  async function addStory() {
    const order = stories.length
    const { data } = await supabase.from('scar_stories').insert({
      user_id: userId, story_order: order, title: `New Story ${order + 1}`,
      situation: '', challenge: '', action: '', result: '',
    }).select().single()
    if (data) setStories(prev => [...prev, data])
  }

  async function removeStory(id: string) {
    if (stories.length <= 1) return
    await supabase.from('scar_stories').delete().eq('id', id).eq('user_id', userId)
    setStories(prev => prev.filter(s => s.id !== id))
  }

  return (
    <div className="grid grid-cols-2 gap-6">
      {/* SCAR Stories */}
      <div>
        <div className="text-[11px] font-semibold text-muted-2 uppercase tracking-widest mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-amber inline-block" />SCAR Story Builder
        </div>

        {stories.map(story => (
          <div key={story.id} className="bg-bg-2 border border-border rounded-lg p-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <input
                className="font-display text-[13px] font-bold bg-transparent border-none outline-none text-muted-1 w-full"
                value={story.title}
                onChange={e => updateField(story.id, 'title', e.target.value)}
                placeholder="Story title…"
              />
              <button onClick={() => removeStory(story.id)}
                className="text-muted-3 hover:text-red text-sm ml-2 flex-shrink-0 transition-colors">✕</button>
            </div>

            {[
              { field: 'situation', label: 'S — Situation (1 sentence)', ph: 'Set the scene fast…' },
              { field: 'challenge', label: 'C — Challenge', ph: 'What specific problem did YOU have to solve?' },
              { field: 'action',    label: 'A — Action (most time here)', ph: 'YOUR specific actions — "I designed", "I built", "I convinced"…' },
              { field: 'result',    label: 'R — Result (quantify)', ph: '$300K, 50% improvement, 3,600 projects — always a number' },
            ].map(({ field, label, ph }) => (
              <div key={field} className="mb-3">
                <label className="font-mono text-[9px] uppercase tracking-widest text-muted-3 block mb-1">{label}</label>
                <textarea
                  className="w-full bg-bg-3 border border-border focus:border-amber rounded-lg px-3 py-2 text-[12px] text-muted-1 resize-none outline-none transition-colors leading-relaxed"
                  rows={field === 'action' ? 3 : 2}
                  placeholder={ph}
                  value={(story as any)[field] ?? ''}
                  onChange={e => updateField(story.id, field, e.target.value)}
                />
              </div>
            ))}
          </div>
        ))}

        <button onClick={addStory}
          className="w-full py-2.5 border border-dashed border-border hover:border-amber/50 text-muted-3 hover:text-amber text-sm font-medium rounded-lg transition-all">
          + Add Story
        </button>
        <p className="font-mono text-[9px] text-muted-3 mt-2">Stories auto-save as you type</p>
      </div>

      {/* Right column */}
      <div>
        {/* Frameworks */}
        <div className="text-[11px] font-semibold text-muted-2 uppercase tracking-widest mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-teal inline-block" />Quick Framework Reference
        </div>
        {FRAMEWORKS.map(fw => (
          <div key={fw.title} className="bg-bg-3 border border-border rounded-lg p-4 mb-3">
            <div className="font-display text-[13px] font-bold text-amber mb-0.5">{fw.title}</div>
            <div className="font-mono text-[9px] text-muted-3 mb-3">{fw.full}</div>
            {fw.steps.map(([l, b]) => (
              <div key={l} className="flex gap-2 py-1.5 text-[12px] border-b border-border last:border-0">
                <span className="font-mono text-amber font-bold w-4 flex-shrink-0">{l}</span>
                <span className="text-muted-2 leading-relaxed" dangerouslySetInnerHTML={{ __html: b }} />
              </div>
            ))}
          </div>
        ))}

        {/* Sharp questions */}
        <div className="text-[11px] font-semibold text-muted-2 uppercase tracking-widest mt-4 mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-blue inline-block" />5 Sharp Questions to Ask Interviewers
        </div>
        <div className="bg-bg-3 border border-border rounded-lg p-4">
          {SHARP_QUESTIONS.map((q, i) => (
            <div key={i} className="flex gap-2 py-2 border-b border-border last:border-0 text-sm text-muted-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber mt-2 flex-shrink-0" />
              <span>"{q}"</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
