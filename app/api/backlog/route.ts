import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { itemKey } = await request.json()
  if (!itemKey) return NextResponse.json({ error: 'Missing itemKey' }, { status: 400 })

  await supabase.from('backlog_dismissals').upsert({ user_id: user.id, item_key: itemKey })
  return NextResponse.json({ ok: true })
}
