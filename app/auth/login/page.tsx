import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import LoginButton from './LoginButton'

export default async function LoginPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (user) redirect('/')

  return (
    <div className="min-h-screen bg-bg-1 flex items-center justify-center relative overflow-hidden">
      {/* Grid bg already in globals.css */}
      <div className="relative z-10 w-full max-w-sm px-6">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="font-display text-[11px] font-bold tracking-[.2em] uppercase text-muted-3 mb-3">
            Chittaranjan Sahu · IIM Raipur
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-muted-1">
            Mission: Hired
          </h1>
          <p className="text-muted-2 text-sm mt-3 leading-relaxed">
            Your 30-day career transformation HQ.<br />
            Salesforce · Management Consulting · Communication.
          </p>
        </div>

        {/* Stats teaser */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {[
            { v: '15', l: 'Quiz Topics' },
            { v: '75', l: 'Questions' },
            { v: '30', l: 'Day Plan' },
          ].map(s => (
            <div key={s.l} className="bg-bg-2 border border-border rounded-lg p-3 text-center">
              <div className="font-display text-xl font-bold text-amber">{s.v}</div>
              <div className="font-mono text-[9px] text-muted-3 mt-1 uppercase tracking-wide">{s.l}</div>
            </div>
          ))}
        </div>

        {/* Login button */}
        <LoginButton />

        <p className="text-center font-mono text-[9px] text-muted-3 mt-5">
          Progress syncs across all your devices · Secured with Google
        </p>
      </div>
    </div>
  )
}
