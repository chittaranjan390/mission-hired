import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import NotesClient from './NotesClient'

export default async function NotesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data } = await supabase
    .from('notes').select('note_type, content').eq('user_id', user.id)

  const notes: Record<string, string> = {}
  for (const row of (data ?? [])) notes[row.note_type] = row.content

  return (
    <div className="p-7 max-w-5xl page-enter">
      <div className="mb-6">
        <h1 className="font-display text-[24px] font-bold tracking-tight">Notes & Reflections 📝</h1>
        <p className="text-muted-2 text-sm mt-1">Interview debrief, insights, wins. Auto-saved to your account.</p>
      </div>
      <NotesClient
        debrief={notes['debrief'] ?? ''}
        insights={notes['insights'] ?? ''}
        wins={notes['wins'] ?? ''}
        userId={user.id}
      />
    </div>
  )
}
