// app/learn/sf/page.tsx
import LearnPage from '@/components/LearnPage'
import { SF_TOPICS } from '@/lib/data'

export default function LearnSFPage() {
  return <LearnPage topics={SF_TOPICS} title="Salesforce Topics ☁️" subtitle="Real-world client scenarios + MCQ quizzes. Each topic scored and tracked." />
}
