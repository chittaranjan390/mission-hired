import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import type { QuizTopic } from '@/lib/data'
import QuizGrid from './QuizGrid'

type Props = { topics: QuizTopic[]; title: string; subtitle: string }

export default async function LearnPage({ topics, title, subtitle }: Props) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data: scores } = await supabase
    .from('quiz_scores').select('topic_id, pct, score, total')
    .eq('user_id', user.id)

  const scoreMap: Record<string, { pct: number; score: number; total: number }> = {}
  for (const s of (scores ?? [])) scoreMap[s.topic_id] = s

  return (
    <div className="p-7 max-w-5xl page-enter">
      <div className="mb-6">
        <h1 className="font-display text-[24px] font-bold tracking-tight">{title}</h1>
        <p className="text-muted-2 text-sm mt-1">{subtitle}</p>
      </div>
      <QuizGrid topics={topics} scores={scoreMap} userId={user.id} />
    </div>
  )
}
