import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import PrepClient from './PrepClient'

export default async function PrepPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data: stories } = await supabase
    .from('scar_stories').select('*').eq('user_id', user.id).order('story_order')

  return (
    <div className="p-7 max-w-5xl page-enter">
      <div className="mb-6">
        <h1 className="font-display text-[24px] font-bold tracking-tight">Interview Arsenal 🗂️</h1>
        <p className="text-muted-2 text-sm mt-1">SCAR story builder + MC frameworks + 5 sharp questions.</p>
      </div>
      <PrepClient stories={stories ?? []} userId={user.id} />
    </div>
  )
}
