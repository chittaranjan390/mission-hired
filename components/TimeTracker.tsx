'use client'
import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

export default function TimeTracker() {
  const pathname = usePathname()
  const sessionStart = useRef<number>(Date.now())
  const currentPage = useRef<string>(pathname)

  async function flush(page: string, startMs: number) {
    const durationSeconds = Math.round((Date.now() - startMs) / 1000)
    if (durationSeconds < 3) return // ignore accidental tab switches
    try {
      await fetch('/api/time-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ page, durationSeconds }),
        keepalive: true, // fires even on page close
      })
    } catch {}
  }

  // Flush on page change
  useEffect(() => {
    const prevPage = currentPage.current
    const prevStart = sessionStart.current
    if (prevPage !== pathname) {
      flush(prevPage, prevStart)
      currentPage.current = pathname
      sessionStart.current = Date.now()
    }
  }, [pathname])

  // Flush on tab hide / page close
  useEffect(() => {
    function onVisibilityChange() {
      if (document.visibilityState === 'hidden') {
        flush(currentPage.current, sessionStart.current)
        // Reset timer — will restart when tab becomes visible again
        sessionStart.current = Date.now()
      } else {
        sessionStart.current = Date.now()
      }
    }

    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => document.removeEventListener('visibilitychange', onVisibilityChange)
  }, [])

  return null // invisible component
}
