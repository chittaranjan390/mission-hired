// ============================================================
// Adaptive next-week plan — rule-based, evidence over guesswork.
//
// Reads the funnel a user reported for the week and returns where
// next week's emphasis should go. The bottleneck logic mirrors how
// a coach would read a pipeline:
//   no applications        → volume problem
//   applications, no reply → targeting/materials problem
//   replies, no interview  → conversion problem (outreach → call)
//   interviews, no offer   → interview performance problem
//   offer(s)               → close mode
// ============================================================

export type WeeklyOutcome = {
  applications: number
  replies: number
  interviews: number
  offers: number
}

export type PlanFocus = 'volume' | 'targeting' | 'conversion' | 'interview' | 'close'

export type PlanRecommendation = {
  focus: PlanFocus
  headline: string
  why: string
  actions: string[]
}

export function planRecommendation(o: WeeklyOutcome): PlanRecommendation {
  if (o.offers > 0) {
    return {
      focus: 'close',
      headline: 'Close mode — you have an offer on the table 🎉',
      why: `${o.offers} offer${o.offers > 1 ? 's' : ''} reported. The job now is negotiation and comparison, not more applications.`,
      actions: [
        'Benchmark the offer: role, CTC breakdown, growth path — never accept the first number',
        'Keep interviewing at your top 2–3 targets; a competing process is your best leverage',
        'Set a decision date and tell every active pipeline about it — deadlines accelerate everything',
        'Prepare a written negotiation ask: one number, one sentence of justification',
      ],
    }
  }

  if (o.interviews > 0) {
    return {
      focus: 'interview',
      headline: 'Interviews are landing — sharpen conversion',
      why: `${o.interviews} interview${o.interviews > 1 ? 's' : ''} but no offer yet. The funnel breaks in the room, so practice beats more pipeline.`,
      actions: [
        'Debrief every interview within 24h in Notes — what worked, what to fix, follow-up sent?',
        'Double mock-interview volume this week: record yourself or use an AI mock session per real interview',
        'Re-drill your weakest SCAR stories out loud — polish beats coverage now',
        'Keep a light application cadence (5/week) so the pipeline doesn’t dry up behind the interviews',
      ],
    }
  }

  if (o.replies > 0) {
    return {
      focus: 'conversion',
      headline: 'Replies are coming — convert them to interviews',
      why: `${o.replies} repl${o.replies > 1 ? 'ies' : 'y'} but no interview scheduled. Warm threads are dying — the gap is the follow-through, not the outreach.`,
      actions: [
        'Answer every open reply within 24h and always propose two concrete time slots',
        'Ask each responder directly for the referral or the hiring manager intro — a reply IS the opening',
        'Prep a 15-min informational-chat script: 3 sharp questions + your 90-second story',
        'Follow up once more on every thread quiet for 4+ days — short, confident, no apology',
      ],
    }
  }

  if (o.applications >= 5) {
    return {
      focus: 'targeting',
      headline: 'Volume is there — the materials or targeting are leaking',
      why: `${o.applications} applications with zero replies. At that volume the problem is what you're sending or who you're sending it to, not effort.`,
      actions: [
        'Run your CV through an ATS check and a recruiter 6-second scan before the next send',
        'Tailor: pick 5 roles and rewrite the top third of the CV per JD instead of 15 generic sends',
        'Switch channels: pair every application with a direct LinkedIn message to a recruiter or alum at that company',
        'Audit your LinkedIn headline + first 2 lines — that’s what every recruiter who got your email checked',
      ],
    }
  }

  return {
    focus: 'volume',
    headline: 'Pipeline is empty — this week is about volume',
    why: `Only ${o.applications} application${o.applications === 1 ? '' : 's'} went out. Nothing downstream can happen until the top of the funnel moves.`,
    actions: [
      'Minimum 10 applications this week — block a daily 45-min application sprint',
      'Send 1 warm outreach per day (alum, ex-colleague, target-company employee)',
      'Batch-prepare: one strong base CV + one adaptable cover note, then execute fast',
      'Log every send so next Sunday’s review runs on real numbers',
    ],
  }
}

/** Program week (1-4, clamped) from the user's start date. */
export function weekNumberFrom(startDate: string): number {
  const days = Math.floor((Date.now() - new Date(startDate).getTime()) / 86400000)
  return Math.min(4, Math.max(1, Math.floor(days / 7) + 1))
}
