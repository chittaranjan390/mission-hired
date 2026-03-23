import LearnPage from '@/components/LearnPage'
import { COMM_TOPICS } from '@/lib/data'

export default function LearnCommPage() {
  return <LearnPage topics={COMM_TOPICS} title="Communication Scenarios 💬" subtitle="Real interview situations + communication MCQ tests." />
}
