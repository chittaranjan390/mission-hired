'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { QuizTopic } from '@/lib/data'

type Score = { pct: number; score: number; total: number }
type Props = { topics: QuizTopic[]; scores: Record<string, Score>; userId: string }

export default function QuizGrid({ topics, scores: initialScores, userId }: Props) {
  const [scores, setScores] = useState(initialScores)
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null)

  const activeTopic = topics.find(t => t.id === activeTopicId) ?? null

  function onScoreUpdate(topicId: string, score: Score) {
    setScores(prev => ({ ...prev, [topicId]: score }))
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        {topics.map(t => {
          const sc = scores[t.id]
          const pct = sc?.pct ?? null
          const scoreColor = pct === null ? '' : pct >= 80 ? 'text-green' : pct >= 60 ? 'text-amber' : 'text-red'
          return (
            <button key={t.id} onClick={() => setActiveTopicId(t.id)}
              className="text-left bg-bg-2 border border-border hover:border-border-strong rounded-lg p-5 transition-all hover:-translate-y-0.5 group"
              style={{ borderTop: `2px solid ${t.color}` }}
            >
              <div className="text-[9px] font-bold tracking-widest uppercase mb-2 font-mono" style={{ color: t.color }}>
                {t.track}
              </div>
              <div className="font-display text-[14px] font-bold mb-1">{t.title}</div>
              <div className="text-xs text-muted-2 mb-4 leading-relaxed">{t.sub}</div>
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-semibold tracking-widest uppercase px-2 py-1 rounded-full border font-mono"
                  style={{ background: `${t.color}15`, color: t.color, borderColor: `${t.color}33` }}>
                  {pct !== null ? '✓ Attempted' : 'Start Quiz →'}
                </span>
                {pct !== null && <span className={`font-mono text-[11px] font-bold ml-auto ${scoreColor}`}>{pct}%</span>}
              </div>
              {pct !== null && (
                <div className="mt-3 h-1 bg-bg-3 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all"
                    style={{ width: `${pct}%`, background: pct >= 80 ? '#4CAF74' : pct >= 60 ? '#F5A623' : '#FF5A5A' }} />
                </div>
              )}
            </button>
          )
        })}
      </div>

      {activeTopic && (
        <QuizModal
          topic={activeTopic}
          existingScore={scores[activeTopic.id]}
          userId={userId}
          onClose={() => setActiveTopicId(null)}
          onScore={onScoreUpdate}
        />
      )}
    </>
  )
}

// ── Quiz Modal ──────────────────────────────────────────────

type ModalProps = {
  topic: QuizTopic
  existingScore?: Score
  userId: string
  onClose: () => void
  onScore: (id: string, score: Score) => void
}

type QState = 'answering' | 'revealed' | 'results'

export function QuizModal({ topic, existingScore, userId, onClose, onScore }: ModalProps) {
  const [qIdx, setQIdx] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [answers, setAnswers] = useState<{ selected: number; correct: number; isRight: boolean }[]>([])
  const [phase, setPhase] = useState<QState>('answering')
  const [score, setScore] = useState(0)
  const supabase = createClient()

  const q = topic.questions[qIdx]
  const total = topic.questions.length
  const letters = ['A', 'B', 'C', 'D']

  function selectOption(i: number) {
    if (phase !== 'answering') return
    setSelected(i)
    const isRight = i === q.ans
    if (isRight) setScore(s => s + 1)
    setAnswers(prev => [...prev, { selected: i, correct: q.ans, isRight }])
    setPhase('revealed')
  }

  async function next() {
    if (qIdx + 1 < total) {
      setQIdx(i => i + 1)
      setSelected(null)
      setPhase('answering')
    } else {
      setPhase('results')
      const finalScore = score + (selected === q.ans ? 0 : 0) // already counted
      const pct = Math.round((answers.filter(a => a.isRight).length / total) * 100)
      const s = { pct, score: answers.filter(a => a.isRight).length, total }
      onScore(topic.id, s)
      await supabase.from('quiz_scores').upsert({
        user_id: userId, topic_id: topic.id, pct: s.pct, score: s.score, total: s.total,
      })
    }
  }

  function retry() {
    setQIdx(0); setSelected(null); setAnswers([]); setScore(0); setPhase('answering')
  }

  const correctCount = answers.filter(a => a.isRight).length
  const finalPct = total > 0 ? Math.round((correctCount / total) * 100) : 0

  return (
    <div className="fixed inset-0 bg-bg-1/90 z-50 flex items-start justify-center p-6 overflow-y-auto backdrop-blur-sm"
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="bg-bg-2 border border-border-strong rounded-xl w-full max-w-2xl mt-4 overflow-hidden animate-fade-in">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div>
            <div className="font-mono text-[9px] tracking-widest uppercase text-muted-3 mb-1" style={{ color: topic.color }}>{topic.track}</div>
            <div className="font-display text-[16px] font-bold">{topic.title}</div>
          </div>
          <div className="flex items-center gap-4">
            {phase !== 'results' && (
              <div className="flex items-center gap-2 font-mono text-[10px] text-muted-3">
                <div className="w-24 h-1 bg-bg-3 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all" style={{ width: `${(qIdx / total) * 100}%`, background: topic.color }} />
                </div>
                {qIdx + 1}/{total}
              </div>
            )}
            <button onClick={onClose} className="w-7 h-7 rounded-full bg-bg-3 border border-border grid place-items-center text-muted-2 hover:text-muted-1 hover:border-border-strong transition-all">✕</button>
          </div>
        </div>

        {phase !== 'results' ? (
          <>
            {/* Scenario (only on Q1) */}
            {qIdx === 0 && (
              <div className="mx-6 mt-5 bg-bg-3 border border-border rounded-lg overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border">
                  <div className="w-5 h-5 rounded-[5px] bg-amber/15 grid place-items-center text-xs">{topic.scenario.ico}</div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-amber font-semibold">Real-World Scenario</span>
                </div>
                <div className="px-4 py-3 text-[13px] text-muted-2 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: topic.scenario.text }} />
              </div>
            )}

            {/* Question */}
            <div className="px-6 py-5">
              <div className="font-mono text-[9px] text-muted-3 mb-2">Question {qIdx + 1} of {total}</div>
              <div className="font-display text-[15px] font-semibold leading-snug mb-4">{q.q}</div>

              <div className="flex flex-col gap-2">
                {q.opts.map((opt, i) => {
                  let cls = 'bg-bg-3 border-border text-muted-2 hover:border-border-strong hover:text-muted-1 cursor-pointer'
                  let letterCls = 'bg-bg-2 border-border-strong text-muted-2'
                  if (phase === 'revealed') {
                    if (i === q.ans) { cls = 'bg-green/8 border-green/40 text-green'; letterCls = 'bg-green border-green text-bg-1' }
                    else if (i === selected) { cls = 'bg-red/8 border-red/40 text-red'; letterCls = 'bg-red border-red text-white' }
                    else { cls = 'bg-bg-3 border-border text-muted-3 opacity-60' }
                  } else if (selected === i) {
                    cls = 'bg-amber/10 border-amber/40 text-muted-1'; letterCls = 'bg-amber border-amber text-bg-1'
                  }
                  return (
                    <div key={i} onClick={() => selectOption(i)}
                      className={`flex items-start gap-3 p-3 rounded-lg border transition-all quiz-opt ${cls} ${phase === 'revealed' ? 'cursor-default' : ''}`}>
                      <div className={`w-6 h-6 rounded-[5px] border grid place-items-center font-mono text-[10px] font-bold flex-shrink-0 transition-all ${letterCls}`}>
                        {letters[i]}
                      </div>
                      <span className="text-[13px] leading-relaxed pt-0.5">{opt}</span>
                    </div>
                  )
                })}
              </div>

              {/* Explanation */}
              {phase === 'revealed' && (
                <div className="mt-4 p-4 bg-teal/8 border border-teal/20 rounded-lg text-[13px] text-muted-2 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: q.exp }} />
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-border flex items-center justify-between">
              <span className="font-mono text-[11px] text-muted-2">
                Score: {answers.filter(a => a.isRight).length}/{answers.length}
              </span>
              {phase === 'revealed' && (
                <button onClick={next} className="bg-amber text-bg-1 font-semibold text-sm px-5 py-2 rounded-lg hover:bg-amber/90 transition-all">
                  {qIdx + 1 < total ? 'Next →' : 'See Results →'}
                </button>
              )}
            </div>
          </>
        ) : (
          /* Results screen */
          <div className="px-6 py-10 text-center">
            <div className="text-5xl mb-3">{finalPct >= 80 ? '🎉' : finalPct >= 60 ? '👍' : '📚'}</div>
            <div className="font-display text-5xl font-extrabold mb-1"
              style={{ color: finalPct >= 80 ? '#4CAF74' : finalPct >= 60 ? '#F5A623' : '#FF5A5A' }}>
              {finalPct}%
            </div>
            <div className="text-muted-2 text-sm mb-6">
              {correctCount}/{total} correct —{' '}
              {finalPct >= 80 ? 'Excellent — you know this cold.' : finalPct >= 60 ? 'Good — review the ones you missed.' : 'Keep studying — retry after reviewing the scenarios.'}
            </div>

            {/* Breakdown */}
            <div className="bg-bg-3 border border-border rounded-lg p-4 text-left mb-6">
              {answers.map((a, i) => (
                <div key={i} className="flex items-center gap-3 py-2 border-b border-border last:border-0 text-sm">
                  <span>{a.isRight ? '✅' : '❌'}</span>
                  <span className="text-muted-2 flex-1 truncate">Q{i + 1}: {topic.questions[i].q.slice(0, 55)}…</span>
                  <span className={`font-mono text-[10px] flex-shrink-0 ${a.isRight ? 'text-green' : 'text-red'}`}>
                    {a.isRight ? 'Correct' : `${letters[a.selected]} → ${letters[a.correct]}`}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex gap-3 justify-center">
              <button onClick={retry} className="bg-amber text-bg-1 font-semibold text-sm px-5 py-2 rounded-lg hover:bg-amber/90 transition-all">↻ Retry</button>
              <button onClick={onClose} className="border border-border text-muted-2 hover:text-muted-1 font-medium text-sm px-5 py-2 rounded-lg hover:border-border-strong transition-all">Done</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
