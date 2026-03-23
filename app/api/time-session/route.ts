import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { page, durationSeconds } = await request.json()
    if (!page || typeof durationSeconds !== 'number' || durationSeconds < 1) {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 })
    }

    const clampedDuration = Math.min(durationSeconds, 3600) // cap at 1 hour
    const today = new Date().toISOString().split('T')[0]

    // Insert raw session
    await supabase.from('time_sessions').insert({
      user_id: user.id,
      page: page.slice(0, 80),
      started_at: new Date(Date.now() - clampedDuration * 1000).toISOString(),
      duration_seconds: clampedDuration,
    })

    // Upsert daily summary via DB function
    await supabase.rpc('upsert_daily_summary', {
      p_user_id: user.id,
      p_date: today,
      p_seconds: clampedDuration,
      p_page: page.slice(0, 80),
    })

    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
