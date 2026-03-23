import type { Metadata } from 'next'
import { Syne, DM_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Sidebar from '@/components/Sidebar'
import TimeTracker from '@/components/TimeTracker'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

const syne = Syne({ subsets: ['latin'], variable: '--font-display', weight: ['400','600','700','800'] })
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-body', weight: ['300','400','500','600'] })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', weight: ['400','500'] })

export const metadata: Metadata = {
  title: 'Mission: Hired',
  description: 'Your 30-day career transformation headquarters',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Auth pages render without sidebar
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} ${jetbrains.variable}`}>
      <body className="bg-bg-1 text-muted-1 font-body antialiased">
        {user ? (
          <div className="flex min-h-screen">
            <Sidebar userId={user.id} />
            <main className="ml-[210px] flex-1 min-h-screen">
              <TimeTracker />
              {children}
            </main>
          </div>
        ) : (
          children
        )}
      </body>
    </html>
  )
}
