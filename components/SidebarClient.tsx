'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

type Props = {
  overallPct: number
  daysSinceStart: number
  tasksDone: number
  totalTasks: number
  habitsToday: number
  drillsDone: number
  quizDone: number
  backlogCount: number
}

const NAV = [
  { href: '/',            label: 'Dashboard',           icon: '⚡', section: 'overview' },
  { href: '/tasks',       label: 'Weekly Tasks',         icon: '📅', section: 'plan', badgeKey: 'tasks' },
  { href: '/habits',      label: 'Daily Habits',         icon: '🌅', section: 'plan', badgeKey: 'habits' },
  { href: '/comm',        label: 'Comm Lab',             icon: '🎙️', section: 'plan', badgeKey: 'drills' },
  { href: '/backlog',     label: 'Backlog',              icon: '⚠️', section: 'plan', badgeKey: 'backlog' },
  { href: '/review',      label: 'Weekly Review',        icon: '🧭', section: 'plan' },
  { href: '/learn/sf',    label: 'Salesforce Topics',    icon: '☁️', section: 'learn', badgeKey: 'quizSF' },
  { href: '/learn/mc',    label: 'MC Frameworks',        icon: '🧠', section: 'learn', badgeKey: 'quizMC' },
  { href: '/learn/comm',  label: 'Comm Scenarios',       icon: '💬', section: 'learn', badgeKey: 'quizCS' },
  { href: '/targets',     label: 'Target Companies',     icon: '🎯', section: 'arsenal' },
  { href: '/prep',        label: 'Interview Prep',       icon: '🗂️', section: 'arsenal' },
  { href: '/notes',       label: 'Notes',                icon: '📝', section: 'arsenal' },
]

const SECTIONS: Record<string, string> = {
  overview: 'Overview',
  plan: '30-Day Plan',
  learn: 'Learn & Test',
  arsenal: 'Arsenal',
}

export default function SidebarClient({
  overallPct, daysSinceStart, tasksDone, totalTasks,
  habitsToday, drillsDone, quizDone, backlogCount,
}: Props) {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  const badges: Record<string, string | number> = {
    tasks:   `${tasksDone}/${totalTasks}`,
    habits:  `${habitsToday}/4`,
    drills:  drillsDone,
    backlog: backlogCount > 0 ? backlogCount : '',
    quizSF:  quizDone,
    quizMC:  '',
    quizCS:  '',
  }

  async function signOut() {
    await supabase.auth.signOut()
    router.push('/auth/login')
    router.refresh()
  }

  const sections = [...new Set(NAV.map(n => n.section))]

  return (
    <nav className="w-[210px] min-h-screen bg-bg-2 border-r border-border flex flex-col fixed left-0 top-0 bottom-0 z-50 overflow-y-auto">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-border">
        <div className="font-display text-[13px] font-extrabold tracking-[.1em] uppercase text-amber">
          Mission: Hired
        </div>
        <div className="font-mono text-[9px] text-muted-3 mt-1 tracking-[.04em]">
          Chittaranjan · IIM Raipur
        </div>
      </div>

      {/* Nav sections */}
      <div className="flex-1 py-2">
        {sections.map(section => (
          <div key={section} className="px-3 py-2">
            <div className="font-mono text-[9px] font-semibold tracking-[.12em] uppercase text-muted-3 px-2 mb-1">
              {SECTIONS[section]}
            </div>
            {NAV.filter(n => n.section === section).map(item => {
              const isActive = pathname === item.href
              const badge = item.badgeKey ? badges[item.badgeKey] : ''
              const isBacklog = item.href === '/backlog'
              const hasAlert = isBacklog && backlogCount > 0
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-3 py-2 rounded-[8px] mb-0.5 text-[12px] font-medium transition-all border
                    ${isActive
                      ? 'bg-amber-dim text-amber border-amber-border'
                      : 'text-muted-2 border-transparent hover:bg-bg-3 hover:text-muted-1'
                    }`}
                >
                  <span className="text-[13px] w-[18px] text-center flex-shrink-0">{item.icon}</span>
                  <span className="flex-1">{item.label}</span>
                  {badge !== '' && (
                    <span className={`text-[9px] font-mono rounded-full px-1.5 py-0.5
                      ${isActive ? 'bg-amber-dim text-amber' : ''}
                      ${hasAlert && !isActive ? 'bg-red/20 text-red' : ''}
                      ${!hasAlert && !isActive ? 'bg-bg-3 text-muted-3' : ''}
                    `}>
                      {badge}
                    </span>
                  )}
                </Link>
              )
            })}
          </div>
        ))}
      </div>

      {/* Bottom: progress + sign out */}
      <div className="p-4 border-t border-border">
        <div className="flex justify-between text-[11px] text-muted-2 mb-1.5">
          <span>Overall Progress</span>
          <span className="font-mono text-amber">{overallPct}%</span>
        </div>
        <div className="h-1 bg-bg-3 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${overallPct}%`, background: 'linear-gradient(90deg, #F5A623, #00C9A7)' }}
          />
        </div>
        <div className="font-mono text-[9px] text-muted-3 text-center mt-2">
          Day {daysSinceStart} of 30
        </div>
        <button
          onClick={signOut}
          className="mt-3 w-full py-1.5 text-[10px] font-mono text-muted-3 border border-border rounded-[6px] hover:text-red hover:border-red/40 transition-all"
        >
          Sign out
        </button>
      </div>
    </nav>
  )
}
