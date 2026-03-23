import { createAdminSupabase } from '@/lib/supabase/server'
import { Resend } from 'resend'
import { NextResponse } from 'next/server'
import { format, subDays } from 'date-fns'

// Called by Vercel Cron every Sunday at 2pm UTC (7:30pm IST)
export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    // Instantiate INSIDE the function so env vars are available at runtime, not build time
    const resend = new Resend(process.env.RESEND_API_KEY)
    const supabase = createAdminSupabase()
    const toEmail = process.env.DIGEST_TO_EMAIL!

    const weekAgo = subDays(new Date(), 7).toISOString().split('T')[0]

    const [tasksRes, habitsRes, drillsRes, quizRes, timeRes, totalTasksRes] = await Promise.all([
      supabase.from('task_completions').select('task_key, completed_at').gte('completed_at', weekAgo + 'T00:00:00'),
      supabase.from('habit_logs').select('habit_id, log_date').gte('log_date', weekAgo),
      supabase.from('drill_logs').select('log_date').gte('log_date', weekAgo),
      supabase.from('quiz_scores').select('topic_id, pct').order('completed_at', { ascending: false }).limit(20),
      supabase.from('daily_summary').select('summary_date, total_seconds').gte('summary_date', weekAgo).order('summary_date'),
      supabase.from('task_completions').select('task_key', { count: 'exact', head: true }),
    ])

    const tasksDoneThisWeek = tasksRes.data?.length ?? 0
    const habitsThisWeek = habitsRes.data?.length ?? 0
    const drillsThisWeek = drillsRes.data?.length ?? 0
    const quizAvg = quizRes.data?.length
      ? Math.round(quizRes.data.reduce((s: number, r: any) => s + r.pct, 0) / quizRes.data.length)
      : 0
    const totalMinutes = (timeRes.data ?? []).reduce((s: number, r: any) => s + Math.round(r.total_seconds / 60), 0)
    const totalTasksDone = totalTasksRes.count ?? 0
    const overallPct = Math.round((totalTasksDone / 48) * 100)
    const habitDays = new Set((habitsRes.data ?? []).map((r: any) => r.log_date))
    const habitDaysCount = habitDays.size
    const bestDay = (timeRes.data ?? []).reduce((best: any, r: any) =>
      (!best || r.total_seconds > best.total_seconds) ? r : best, null)

    const html = buildEmailHtml({
      tasksDoneThisWeek, habitsThisWeek, drillsThisWeek, quizAvg,
      totalMinutes, overallPct, totalTasksDone, habitDaysCount, bestDay,
      weekEndDate: format(new Date(), 'd MMMM yyyy'),
    })

    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL!,
      to: toEmail,
      subject: `Mission: Hired — Week in Review (${format(new Date(), 'd MMM')})`,
      html,
    })

    if (error) throw error
    return NextResponse.json({ ok: true, sent: toEmail })
  } catch (err: any) {
    console.error('Digest error:', err)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

function buildEmailHtml({
  tasksDoneThisWeek, habitsThisWeek, drillsThisWeek, quizAvg,
  totalMinutes, overallPct, totalTasksDone, habitDaysCount,
  bestDay, weekEndDate,
}: any) {
  const progressBar = (pct: number, color: string) =>
    `<div style="height:6px;background:#1A1D2E;border-radius:99px;overflow:hidden;margin-top:6px">
       <div style="height:100%;width:${pct}%;background:${color};border-radius:99px"></div>
     </div>`

  const statBox = (label: string, value: string | number, sub: string, color: string) =>
    `<td style="width:25%;padding:12px;text-align:center">
       <div style="background:#0E1018;border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:16px 8px">
         <div style="font-family:monospace;font-size:9px;letter-spacing:.08em;text-transform:uppercase;color:#4A4F6A;margin-bottom:6px">${label}</div>
         <div style="font-size:26px;font-weight:700;color:${color};line-height:1">${value}</div>
         <div style="font-size:10px;color:#7C8099;margin-top:4px">${sub}</div>
       </div>
     </td>`

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://mission-hired.vercel.app'

  return `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#07080D;font-family:'DM Sans',Arial,sans-serif;color:#E8EAF0">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr><td align="center" style="padding:32px 16px">
      <table width="580" cellpadding="0" cellspacing="0" style="max-width:580px">
        <tr><td style="background:#0E1018;border:1px solid rgba(255,255,255,0.07);border-radius:16px 16px 0 0;padding:28px 32px;border-bottom:none">
          <div style="font-size:10px;letter-spacing:.15em;text-transform:uppercase;color:#4A4F6A;margin-bottom:6px;font-family:monospace">WEEKLY DIGEST · ${weekEndDate}</div>
          <div style="font-size:26px;font-weight:800;letter-spacing:-.02em;color:#E8EAF0">Mission: Hired</div>
          <div style="font-size:13px;color:#7C8099;margin-top:4px">Your week in review, Chittaranjan.</div>
        </td></tr>
        <tr><td style="background:#141622;border:1px solid rgba(255,255,255,0.07);border-top:none;border-bottom:none;padding:20px 32px">
          <table width="100%" cellpadding="0" cellspacing="0"><tr>
            <td><div style="font-size:11px;color:#7C8099;margin-bottom:4px">Overall progress</div>
              <div style="font-size:32px;font-weight:800;color:#F5A623">${overallPct}%</div>
              <div style="font-size:11px;color:#4A4F6A">${totalTasksDone} of 48 tasks</div></td>
            <td style="text-align:right"><div style="font-size:11px;color:#7C8099;margin-bottom:4px">Time this week</div>
              <div style="font-size:32px;font-weight:800;color:#9B7FFF">${totalMinutes}m</div>
              <div style="font-size:11px;color:#4A4F6A">${Math.round(totalMinutes / 7)}m avg/day</div></td>
          </tr></table>
          ${progressBar(overallPct, '#F5A623')}
        </td></tr>
        <tr><td style="background:#0E1018;border:1px solid rgba(255,255,255,0.07);border-top:none;border-bottom:none;padding:20px 32px">
          <div style="font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#7C8099;margin-bottom:14px">This Week</div>
          <table width="100%" cellpadding="0" cellspacing="0"><tr>
            ${statBox('Tasks Done', tasksDoneThisWeek, 'this week', '#4A9EFF')}
            ${statBox('Habit Days', habitDaysCount, 'out of 7', '#00C9A7')}
            ${statBox('Drills', drillsThisWeek, 'speaking drills', '#F5A623')}
            ${statBox('Quiz Avg', quizAvg ? quizAvg + '%' : '—', 'across topics', '#9B7FFF')}
          </tr></table>
        </td></tr>
        <tr><td style="background:#0E1018;border:1px solid rgba(255,255,255,0.07);border-top:none;border-bottom:none;padding:20px 32px">
          <div style="border-left:3px solid #F5A623;padding-left:16px">
            <div style="font-size:11px;font-family:monospace;letter-spacing:.06em;text-transform:uppercase;color:#4A4F6A;margin-bottom:6px">This week's reminder</div>
            <div style="font-size:14px;color:#7C8099;line-height:1.7;font-style:italic">
              ${overallPct >= 75
                ? '"You\'re in the top tier of prepared candidates. Keep the momentum — Week 4 is where offers are made."'
                : overallPct >= 50
                ? '"You\'re past the halfway point. The gap between you and your target offer is closing daily."'
                : '"Every task you complete changes your probability. Your IIT + IIM + Salesforce combination is rare — execution is all that\'s left."'}
            </div>
          </div>
        </td></tr>
        <tr><td style="background:#141622;border:1px solid rgba(255,255,255,0.07);border-top:none;border-radius:0 0 16px 16px;padding:24px 32px;text-align:center">
          <a href="${appUrl}" style="display:inline-block;background:#F5A623;color:#07080D;font-weight:700;font-size:13px;padding:12px 28px;border-radius:8px;text-decoration:none">
            Open Mission: Hired →
          </a>
          <div style="font-size:10px;color:#4A4F6A;margin-top:14px;font-family:monospace">Sent every Sunday</div>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}
