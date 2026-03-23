// ============================================================
// MISSION: HIRED — All static data
// ============================================================

export const WEEK_DATA = {
  1: {
    title: 'Foundation — Know Your Story',
    desc: 'Build your two CVs, refine your narrative, set your target list.',
    daily: [
      '30 min reading: 1 industry article (HBR, ET, McKinsey Insights)',
      'Record yourself speaking 2 min on any topic — watch it back',
      'Solve 1 case framework from Victor Cheng',
      'Send 1 LinkedIn connection with a personalised note',
    ],
    sf: [
      'Rewrite CV — lead with Mindsprint B2B marketplace, quantify every bullet',
      'Add Data Cloud + Agentforce certs prominently on CV & LinkedIn',
      "Map your current role KPIs to SF job descriptions on Naukri",
      "Complete Trailhead: 'Salesforce Basics' + 'Admin Beginner' trail",
      'Research targets: Accenture SF, Deloitte Digital, Wipro CoE, TCS iON',
      'Optimise LinkedIn headline with SF certs + IIM Raipur MBA',
    ],
    mc: [
      'Rewrite consulting CV — impact first, 1 page, SCAR bullets with $ numbers',
      'Build your consulting story: IIT + IIM + TCS delivery + current pre-sales',
      'Download Victor Cheng Case Interview Secrets or Case In Point',
      'Research: EY Parthenon, KPMG Advisory, PwC Consulting, BCG Platinion',
      'Join PrepLounge or IIM Raipur peer case practice group on LinkedIn',
      'Register on Naukri, LinkedIn, Instahyre with updated consulting CV',
    ],
  },
  2: {
    title: 'Build — Deepen Skills & Content',
    desc: 'Go deep on Trailhead, learn 4 core MC frameworks, prepare 3 key impact stories.',
    daily: [
      '30 min reading + 1 Trailhead module minimum',
      'Record 1 answer to a behavioral PEI question — review pace + filler words',
      '2 solo case practices (timer on — 20 min max)',
      'Send 1 LinkedIn outreach to SF consultant or IIM alum at consulting firm',
    ],
    sf: [
      "Complete Trailhead: 'Salesforce for Sales' + 'Service Cloud Basics'",
      'Prepare 3 SCAR stories with quantified outcomes from Mindsprint + TCS',
      "Practice out loud: 'How would you configure Salesforce for a B2B marketplace?'",
      'Start Agentforce Specialist badge on Trailhead — AI differentiator',
      'Message 5 SF consultants on LinkedIn — 15-min informational chat',
      'Apply to first 5 SF roles on Naukri/LinkedIn with tailored cover note',
    ],
    mc: [
      'Master 4 core frameworks: Profitability, Market Entry, M&A, Operations',
      'Do 2 timed solo case practices daily from Victor Cheng or PrepLounge',
      "'Tell me about yourself' — 90 seconds, rehearsed but not robotic",
      'Apply to 5 consulting roles — tailor cover letter per firm',
      'Find 1 IIM Raipur alum at a consulting firm — warm referral chat',
      'Read 1 McKinsey/BCG published case study daily for vocabulary + thinking',
    ],
  },
  3: {
    title: 'Practice — Simulate the Real Thing',
    desc: 'Move from solo study to live simulation. Record everything. Fix specific gaps.',
    daily: [
      '1 recorded mock interview — brutal self-review on structure + filler words',
      "Stress test: 'tell me about yourself' to someone unfamiliar",
      '10 mental math drills — market sizing guesstimation speed',
      'Follow up on all Week 2 applications — short confident email',
    ],
    sf: [
      'Do 2 mock SF functional interviews with a peer/senior — record and review',
      "Prep demo script: 'Walk me through a Salesforce solution you designed'",
      'Whiteboard practice: draw a CRM architecture for a new B2B client',
      "Research each target company's SF practice + recent client wins",
      'Prepare 5 sharp questions to ask SF interviewers',
      'Apply to 10 more SF roles — aim for 15+ total by end of week',
    ],
    mc: [
      'Do 4 live partner cases (2 as interviewer, 2 as candidate)',
      'Debrief every case — framework fit, math speed, recommendation sharpness',
      'Prepare 5 leadership/impact SCAR stories from IIM + TCS',
      "Research each firm's recent published insights + news",
      'Book informational chats with warm connections from Week 2',
      'Practice back-to-back: 15 min PEI + 30 min case in one sitting',
    ],
  },
  4: {
    title: 'Execute — Interview Mode',
    desc: 'Apply aggressively, interview confidently, iterate within 24 hours.',
    daily: [
      'Debrief every interview within 24 hours — what to fix, what to keep',
      'Keep doing mock cases even if live interviews are running',
      '1 new warm connection per day — your network compounds',
      'Morning reminder: rejection is data, not verdict',
    ],
    sf: [
      'Target 15+ total SF applications — Accenture, Deloitte, Wipro, Capgemini',
      'For each interview: prepare 1 industry insight specific to that company',
      'After every interview: 3-bullet debrief (worked, fix, follow-up)',
      'Send thank-you notes within 24 hours of every interview',
      'Consider Salesforce Admin 201 cert if 3+ free days available',
      'Benchmark any offers — never accept first without comparing',
    ],
    mc: [
      'Apply to 10+ consulting roles including boutique tech advisory firms',
      'Final simulation: back-to-back case + PEI in 1 sitting',
      'Prepare a sharp closing argument: why you specifically fit each firm',
      'Push hard on IIM alumni referrals — 3–5× more effective than cold apply',
      'Research compensation benchmarks for MC roles at your level in India',
      'If offer received: evaluate against career trajectory, not just salary',
    ],
  },
} as const

export const HABITS = [
  { id: 'reading',  label: '📖 Industry reading (30 min)',       sub: 'HBR / ET / McKinsey Insights' },
  { id: 'record',   label: '🎙️ Record & review speaking (2 min)', sub: 'No notes · Watch back next day' },
  { id: 'case',     label: '🧩 Case framework practice',          sub: '1 case minimum · Timed' },
  { id: 'linkedin', label: '🌐 LinkedIn outreach (1 person)',      sub: 'Personalised · SF consultant or IIM alum' },
] as const

export const DRILL_TOPICS = [
  'Explain how Salesforce CRM creates value for a B2B company',
  'Walk through your biggest professional achievement in 2 minutes',
  'Why do technology transformations fail, and how do you prevent it?',
  'Describe a time you changed someone\'s mind using data',
  'What trends in enterprise software excite you most right now?',
  'How has AI changed the Salesforce consulting landscape?',
  'Pitch yourself for a Senior Consultant role at a top-4 firm',
  'What was the hardest decision you made at TCS and why?',
  'What would you do in the first 30 days of a new consulting role?',
  'Why consulting over a corporate strategy role?',
  'Describe your leadership style with a specific example',
  'Walk me through a market sizing problem for a new product',
  'How do you handle a situation where the client is wrong?',
  'What is your biggest strength used under real pressure?',
  'Close: Summarise why you\'re the right hire in under 60 seconds',
  'Explain digital transformation to a traditional manufacturing CEO',
  'What\'s your framework for prioritising competing deadlines?',
  'Describe a failure and what you learned from it',
  'How do you build trust with a difficult client stakeholder?',
  'What does good pre-sales look like and how do you win RFPs?',
  'Describe the Mindsprint B2B marketplace project in plain language',
  'What makes a great SF functional consultant vs a mediocre one?',
  'Explain what a B2B marketplace is to a non-technical executive',
  "What's one business problem in India that urgently needs solving?",
  'How would you design a GTM plan for a new SaaS product?',
  'Describe a time you led without formal authority',
  'What do you believe about consulting that most people disagree with?',
  "What's your 5-year career vision and why does this role fit?",
  'How would you retain a key enterprise client considering leaving?',
  "What's the most complex stakeholder situation you've navigated?",
]

export const SF_COMPANIES = [
  { id: 'AC', name: 'Accenture',      role: 'Salesforce Functional Consultant', note: 'Largest SF SI in India. Strong bench programme.',       color: '#9B59B6' },
  { id: 'DD', name: 'Deloitte Digital',role: 'Salesforce Consultant',           note: 'Strong consulting+SF hybrid. Good for IIM profiles.',   color: '#2E86AB' },
  { id: 'WP', name: 'Wipro',           role: 'Salesforce Lead Consultant',       note: 'SF CoE growing fast. Pre-sales exp is a differentiator.', color: '#27AE60' },
  { id: 'TC', name: 'TCS Digital',     role: 'SF Functional Consultant',         note: 'You have internal contacts — leverage them.',           color: '#E74C3C' },
  { id: 'IF', name: 'Infosys',         role: 'SF Consultant (CoE)',              note: 'Salesforce CoE. Look for Cobalt programme roles.',       color: '#F39C12' },
  { id: 'CG', name: 'Capgemini',       role: 'Salesforce Architect',             note: 'Hiring in SF Data Cloud space aggressively.',           color: '#1ABC9C' },
]

export const MC_COMPANIES = [
  { id: 'EY', name: 'EY Parthenon',    role: 'Consultant / Senior Consultant', note: 'Strategy boutique within EY. IIM profiles preferred.',  color: '#F9CA24' },
  { id: 'PW', name: 'PwC Consulting',  role: 'Associate / Consultant',         note: 'Tech & digital practice. Good for your background.',    color: '#E55039' },
  { id: 'KP', name: 'KPMG Advisory',   role: 'Consultant',                     note: 'Strategy & Operations. Strong in financial services.',  color: '#2980B9' },
  { id: 'BC', name: 'BCG Platinion',   role: 'Consultant (Tech)',              note: 'Tech arm of BCG. IIT+IIM profile is competitive.',      color: '#444444' },
  { id: 'DS', name: 'Deloitte S&O',    role: 'Business Analyst / Consultant',  note: 'Largest consulting headcount in India.',               color: '#27AE60' },
  { id: 'AM', name: 'Alvarez & Marsal',role: 'Associate',                      note: 'Boutique. High pay. Operations transformation focus.',  color: '#8E44AD' },
]

export const STATUS_LABELS = ['Target 🎯', 'Applied 📩', 'Interview 🔥', 'Offer ✅', 'Rejected ❌']

export const QUOTES = [
  'Your IIT + IIM + Salesforce stack is rare. The only gap is interview execution.',
  'Rejection is data, not verdict. Debrief, adjust, go again.',
  'Consultants get hired for how they think, not what they know. Show structure.',
  'The person who practises every day beats the one who crams, every time.',
  'Your B2B marketplace project at Mindsprint is your crown jewel — lead with it.',
  'One warm IIM alumni referral is worth 20 cold applications. Use your network.',
  'Communication is a trained skill, not a talent. Record today.',
  'Slow down when you speak. Confidence sounds unhurried.',
  'The 3-second pause before answering signals maturity, not weakness.',
  'Lead with results, not backstory. BLUF every answer.',
]

// ── Quiz Topics ──────────────────────────────────────────────

export type QuizQuestion = {
  q: string
  opts: string[]
  ans: number
  exp: string
}

export type QuizTopic = {
  id: string
  track: 'Salesforce' | 'Management Consulting' | 'Communication'
  color: string
  title: string
  sub: string
  scenario: { ico: string; text: string }
  questions: QuizQuestion[]
}

export const SF_TOPICS: QuizTopic[] = [
  {
    id: 'sf1', track: 'Salesforce', color: '#4A9EFF',
    title: 'Sales Cloud & Lead Management',
    sub: 'CRM pipeline, lead-to-opportunity flow, forecasting',
    scenario: { ico: '🏢', text: '<strong>TechZen India</strong> — a B2B SaaS company with 50 sales reps currently tracking leads in Excel. Deals get lost, follow-ups are missed, and the VP Sales cannot forecast revenue. You are the functional consultant leading the Salesforce Sales Cloud implementation.' },
    questions: [
      { q: "TechZen gets leads from 4 sources: website, cold outreach, partner referrals, trade shows. Best way to capture lead source for reporting?", opts: ['Create 4 separate Lead record types','Use the standard Lead Source picklist field','Create custom text fields for each source','Use Opportunities instead of Leads'], ans: 1, exp: '<strong>The Lead Source picklist</strong> is the standard field for exactly this. It enables clean reporting on which sources convert best. Custom text fields cause data inconsistency across 50 reps.' },
      { q: 'VP Sales wants deals expected to close this quarter where probability > 60%. Which Salesforce feature solves this?', opts: ['Reports filtered by Stage','Opportunity Forecast Categories (Commit/Best Case)','Einstein Lead Scoring','Custom list views on Opportunity'], ans: 1, exp: '<strong>Forecast Categories</strong> map to Opportunity Stages and let the VP see pipeline by confidence level — Commit for certain deals, Best Case for stretch deals.' },
      { q: 'Deals over ₹50 lakhs must get VP approval before moving to Proposal Sent. What do you configure?', opts: ['Validation Rule on Amount field','Approval Process triggered by Stage change','Workflow Rule sending email to VP','Assignment Rule routing to VP queue'], ans: 1, exp: '<strong>Approval Processes</strong> trigger on field changes, route to the VP, and lock the record pending decision — the complete workflow the team needs.' },
      { q: 'Sales reps create duplicate lead records for the same contact. First recommendation?', opts: ['Train reps to search before creating','Enable Duplicate Management Rules in Salesforce Setup','Buy a third-party deduplication tool','Merge all existing duplicates manually'], ans: 1, exp: '<strong>Duplicate Management</strong> (Matching Rules + Duplicate Rules) is native and compares incoming records against existing ones — preventing duplicates before they occur.' },
      { q: "CEO asks: Can reps see a customer's full history — emails, calls, meetings, and deals — in one place?", opts: ["Yes — the Activity Timeline shows all logged interactions","No — emails are only in Gmail","Partially — only native activities visible","Yes but only with Einstein enabled"], ans: 0, exp: "<strong>The Activity Timeline</strong> on Account/Contact records shows all logged calls, emails, meetings, and tasks. With Gmail/Outlook integration, external emails sync too." },
    ],
  },
  {
    id: 'sf2', track: 'Salesforce', color: '#4A9EFF',
    title: 'Service Cloud & Case Management',
    sub: 'Support tickets, SLAs, escalation, omni-channel',
    scenario: { ico: '📞', text: '<strong>SpeedNet Telecom</strong> handles 8,000 support tickets/month across phone, email, and WhatsApp. 40% are mis-routed. SLA breaches cost ₹15 lakh/month in penalties. You have 8 weeks to implement Salesforce Service Cloud.' },
    questions: [
      { q: 'Internet outage tickets must be resolved in 4 hours. Auto-escalate to Level 2 at 3 hours. Which feature?', opts: ['Assignment Rules','Entitlements and Milestones with Escalation Actions','Workflow Rules sending email alerts','Case Teams'], ans: 1, exp: '<strong>Entitlements + Milestones</strong> are the SLA engine. You define a Milestone (4h resolution), set Escalation Actions at 75% elapsed time → escalate. Assignment Rules route cases but don\'t track time.' },
      { q: 'A customer sends the same ticket via email AND WhatsApp. How does Service Cloud prevent duplicate cases?', opts: ['Manual check by supervisor','Duplicate Case Management using Matching Rules','Omni-Channel routing deduplication','Auto-merge based on phone number'], ans: 1, exp: '<strong>Duplicate Case Matching Rules</strong> compare incoming cases on contact, subject, or channel and alert agents or auto-merge, combined with a unified Contact record.' },
      { q: 'Agents should handle highest-priority tickets first, automatically, regardless of channel. What to configure?', opts: ['Manual queue management by team lead','Omni-Channel with Priority-based routing','Email-to-Case routing rules','Case Assignment Rules by product type'], ans: 1, exp: '<strong>Omni-Channel</strong> is the real-time routing engine — sets Case priority, agent capacity, skills, and automatically pushes highest-priority cases to the most available skilled agent across all channels.' },
      { q: 'COO wants real-time dashboard: open cases by priority, avg resolution time, SLA breach rate. Which tools?', opts: ['Excel export from Cases object','Salesforce Reports + Dashboards with real-time refresh','Einstein Analytics (Tableau CRM) only','Third-party BI tool'], ans: 1, exp: '<strong>Reports + Dashboards</strong> in Service Cloud cover this natively. Case reports filter by Priority, calculate average close time, flag SLA Milestone completion. Tableau CRM is overkill for standard operational metrics.' },
      { q: "Agent asks: 'How do I find the right answer to a technical question without escalating every time?' You recommend:", opts: ['Google Search','Salesforce Knowledge Base (Articles linked to Cases)','Internal email to senior agent','Case Comments thread'], ans: 1, exp: '<strong>Salesforce Knowledge</strong> creates verified article libraries by topic/product. Agents search Knowledge while on a case and attach the right article, reducing handle time and escalations.' },
    ],
  },
  {
    id: 'sf3', track: 'Salesforce', color: '#4A9EFF',
    title: 'Data Cloud & Unified Customer Profile',
    sub: 'CDP, data ingestion, identity resolution, segmentation',
    scenario: { ico: '🛒', text: '<strong>FreshMart</strong> — Indian D2C grocery brand with 2M customers. Data lives in 4 silos: website (Google Analytics), mobile app (Firebase), offline stores (POS), and loyalty programme. Marketing can\'t personalise because they don\'t know if the same person buys online and offline. You\'re implementing Salesforce Data Cloud.' },
    questions: [
      { q: "FreshMart's loyalty DB uses phone as ID, website uses email, POS uses numeric ID. Which Data Cloud feature unifies these into one profile?", opts: ['Data Mapping Rules','Identity Resolution with Matching Rules','Customer 360 Audiences','Segment Builder'], ans: 1, exp: '<strong>Identity Resolution</strong> uses configurable Matching Rules (fuzzy/exact match on email, phone, name+address) to unify records from different sources into a single Unified Individual Profile.' },
      { q: 'Target: customers who bought Atta in last 30 days but NOT cooking oil in last 90 days. Which feature?', opts: ['Einstein Lead Scoring','Segment Builder with inclusion/exclusion criteria','Flow Builder automation','Marketing Cloud Journey Builder'], ans: 1, exp: '<strong>Segment Builder</strong> creates precise audience segments using AND/OR/NOT logic on any unified data attribute — purchase categories, recency, frequency.' },
      { q: "FreshMart's IT asks: 'How does Data Cloud get data from our POS system?' Most common ingestion method for batch data?", opts: ['Manual CSV upload every day','Data Stream using Amazon S3 or SFTP connector','Real-time API call from each POS transaction','Salesforce Flow running hourly'], ans: 1, exp: '<strong>Data Streams</strong> connect Data Cloud to external sources. For batch POS data, configure an S3 or SFTP Data Stream — nightly file export, Data Cloud ingests and processes it.' },
      { q: "CMO: 'For our top 10% customers, trigger a personalised email within 1 hour of any purchase.' What Data Cloud concept enables this?", opts: ['Batch Segment refresh every 24 hours','Calculated Insights updated nightly','Streaming Data + Real-time Segments + Activation','Marketing Cloud Scheduled Campaign'], ans: 2, exp: '<strong>Streaming ingestion + Real-time Segments</strong> updates a customer\'s profile and segment membership within minutes of a transaction event. Batch processing would miss the 1-hour window entirely.' },
      { q: "CMO asks: 'Are the profiles being built correctly?' You recommend:", opts: ['Export all profiles to Excel and review manually','Use Data Explorer in Data Cloud to browse Unified Individual profiles','Ask IT to write a SQL query on the backend','Check the setup audit log'], ans: 1, exp: '<strong>Data Explorer</strong> lets non-technical users browse unified profiles, see which sources contributed data, and verify identity resolution worked — the standard QA step before activating segments.' },
    ],
  },
  {
    id: 'sf4', track: 'Salesforce', color: '#4A9EFF',
    title: 'Agentforce & AI in Salesforce',
    sub: 'Agents, prompts, Einstein Trust Layer, automation',
    scenario: { ico: '🤖', text: '<strong>ShieldLife Insurance</strong> wants Agentforce to handle first-line customer queries: policy status checks, claims updates, renewal reminders — without human agents. 60% of their 12,000 monthly service contacts are routine queries.' },
    questions: [
      { q: "AI agent should answer 'What is my claim #CL-4521 status?' and look it up in Salesforce. Which component enables actions that retrieve live data?", opts: ['Prompt Templates','Agent Actions (Flows or Apex called by the Agent)','Einstein Prediction Builder','A hardcoded FAQ bot'], ans: 1, exp: '<strong>Agent Actions</strong> are the tools an Agentforce Agent can call. Build a Flow or Apex that queries the Claims object, expose it as an Action. Prompt Templates handle text generation — they don\'t fetch live Salesforce data.' },
      { q: "Compliance team: 'What stops the AI from making up claim amounts?' The correct answer:", opts: ["The agent is instructed in system prompt to only use Salesforce data","Einstein Trust Layer with data grounding — responses anchored to actual retrieved records","The model has been fine-tuned on insurance data","Human review of every AI response"], ans: 1, exp: '<strong>Einstein Trust Layer</strong> includes Data Grounding — the agent retrieves actual Salesforce records before generating a response. It also masks PII before sending to the LLM. Prompt instructions are not architecturally enforceable.' },
      { q: '15% of AI conversations get stuck and escalate to human agents after 2 weeks. Most likely cause?', opts: ['The AI model is too expensive','The Agent Topics don\'t cover edge cases like multi-policy holders or disputed claims','Salesforce servers are slow','Customers don\'t trust AI'], ans: 1, exp: '<strong>Agent Topics</strong> define what an agent can handle. If customers ask outside the defined topic scope, the agent correctly escalates. Fix: expand Topics with new intents or build a Fallback topic. This is normal in AI agent rollouts.' },
      { q: 'VP Operations wants: How many contacts did the AI fully resolve vs escalate each day? Which Salesforce feature?', opts: ['Agent Conversation Transcripts in custom object + Reports','A manual log kept by team lead','Einstein Analytics only','Agentforce doesn\'t log conversation outcomes'], ans: 0, exp: '<strong>Agentforce logs conversations</strong> as Messaging Sessions with outcome data. Build Reports on session outcomes — resolved vs escalated — by day, topic, and agent.' },
      { q: "CEO: 'If AI handles 60% of contacts, do we reduce headcount?' Best consultant response:", opts: ['Yes, immediately reduce team by 60%','Redeploy agents to complex cases and relationship management — AI handles volume, humans handle judgment and retention','Stop the project until HR approves headcount changes','AI cannot replace agents in insurance'], ans: 1, exp: 'Present AI as a capacity and quality lever: agents shift from routine queries to complex claims, relationship calls, retention — higher value work. This is more profitable and reduces change management risk vs cutting headcount.' },
    ],
  },
  {
    id: 'sf5', track: 'Salesforce', color: '#4A9EFF',
    title: 'CRM Architecture & Solution Design',
    sub: 'Object model, integrations, governance, security',
    scenario: { ico: '🏗️', text: '<strong>AgriGrow</strong> sells fertilisers and seeds to 5,000 farmer cooperatives across India. They want Salesforce to manage: distributor accounts, field sales activities, orders, and farmer complaints. You\'re doing the architecture session.' },
    questions: [
      { q: 'AgriGrow has Distributors (companies) and Farmers (individuals who buy from distributors). Best Salesforce data model?', opts: ['Two separate custom objects with no relationship','Account object for Distributors, Contact object for Farmers linked to their Distributor Account','Two separate Salesforce orgs','Lead objects for both'], ans: 1, exp: '<strong>Account (Distributor) → Contact (Farmer)</strong> is the standard Salesforce B2B data model. Contacts have a lookup to their parent Account — enables activity logging at both levels and relationship reporting.' },
      { q: 'Field sales reps visit 10–15 cooperatives/day and log notes. They\'re mostly offline in rural areas. What do you recommend?', opts: ['Laptop-based Salesforce full site','Salesforce Mobile App with offline mode enabled','WhatsApp reports sent to manager','Custom mobile app built from scratch'], ans: 1, exp: '<strong>Salesforce Mobile App with offline caching</strong> lets reps log visits, create tasks, update records without connectivity. Data syncs when back online. Included with Sales Cloud licenses — no extra cost or development.' },
      { q: "AgriGrow's SAP holds inventory. Reps want live stock availability in Salesforce. Recommended integration approach?", opts: ['Copy all SAP data daily via Data Loader','Real-time API integration: Salesforce calls SAP REST/SOAP when rep requests stock','Give reps SAP login credentials','No integration — reps call the warehouse'], ans: 1, exp: '<strong>Real-time API integration</strong> is correct for stock checks — you don\'t want stale daily data mid-conversation. Build an External Service or Apex callout to SAP\'s API. Data Loader copies create sync lag and duplication.' },
      { q: "CTO: 'How do we stop reps from deleting Account records or changing data they shouldn't?' Your answer:", opts: ['Trust all reps','Salesforce Profiles + Permission Sets + Field-Level Security + Record-sharing rules','Password policies','Manual approval workflow for every change'], ans: 1, exp: '<strong>Salesforce security model</strong>: Profiles (baseline), Permission Sets (additional), Field-Level Security (hide/read-only fields), Sharing Rules (who sees which records). This layered model is the correct architectural answer.' },
      { q: '6 months post-go-live: 200 custom fields, 150 reports, app is slow. Root cause and fix?', opts: ['Upgrade to more expensive edition','Technical debt from ungoverned customisation — Org Health Audit + cleanup','The internet is slow in rural India','Add more Salesforce admins'], ans: 1, exp: '<strong>Org sprawl</strong> is the most common post-go-live problem. 200 custom fields means many are unused. Fix: Org Health Audit — identify unused fields, archive old reports, simplify layouts, establish change governance process.' },
    ],
  },
  {
    id: 'sf6', track: 'Salesforce', color: '#4A9EFF',
    title: 'Pre-Sales & RFP Response',
    sub: 'Scoping, solution design, proposal writing, deal strategy',
    scenario: { ico: '📋', text: '<strong>BuildNext Infra</strong> RFP: Salesforce B2B sales CRM + ERP integration + mobile app for field reps + 3-year support plan. Budget ₹80 lakhs. Decision in 3 weeks. You\'re leading the pre-sales response for Mindsprint.' },
    questions: [
      { q: 'The first thing you do after reading the RFP is:', opts: ['Start writing the proposal immediately','Schedule a discovery call to clarify scope ambiguities before committing to a solution','Submit a generic Salesforce overview deck','Ask for an extension'], ans: 1, exp: '<strong>Discovery before proposal</strong> is the #1 pre-sales rule. The RFP says ERP integration but doesn\'t specify which ERP, how many users, or data volumes. A 1-hour discovery call changes your win probability significantly.' },
      { q: "Your competitor proposes a custom-built mobile app. You propose Salesforce Mobile. Strongest argument?", opts: ['Salesforce Mobile is cheaper to build','Salesforce Mobile is already tested, maintained, included in the license — custom builds add 6–12 months and ongoing maintenance cost','Custom apps are always better','Mobile doesn\'t matter in construction'], ans: 1, exp: '<strong>Total Cost of Ownership</strong>: Salesforce Mobile = ₹0 development, included in license, updated automatically. Custom app = ₹15–25L to build, ₹3–5L/year to maintain, 6 months to build. 25% of budget for included functionality.' },
      { q: 'Licenses ₹15L/year, implementation ₹30L, support ₹8L/year. What is the 3-year TCO?', opts: ['₹75L','₹93L','₹69L','₹99L'], ans: 3, exp: '<strong>3-year TCO = Implementation + (License × 3) + (Support × 3)</strong> = 30 + (15×3) + (8×3) = 30 + 45 + 24 = <strong>₹99L</strong>. Pre-sales consultants must be precise on TCO — a ₹20L error is a credibility-killer.' },
      { q: "Final presentation: 'Your price is 20% higher.' Response strategy?", opts: ['Immediately offer a 20% discount','Defend value — compare TCO, risk, delivery track record, and post-live support quality vs competitor','Say your solution is better without specifics','Lose gracefully'], ans: 1, exp: '<strong>Value-based selling</strong>: ask "What\'s included in their quote?" then compare apples-to-apples. Cheaper proposals often exclude training, data migration, integrations. Make the comparison explicit before discussing price.' },
      { q: 'You win the deal. During kickoff, client adds 3 new requirements not in SOW. What do you do?', opts: ['Implement them to keep the client happy','Log them as Change Requests with scope, effort estimate, and cost before any work begins','Refuse all changes','Implement and hope to charge later'], ans: 1, exp: '<strong>Change Control</strong>: every addition gets a Change Request document with hours, cost, and timeline impact. Client signs before work starts. "Implement and hope to charge later" is how consulting projects lose margin.' },
    ],
  },
]

export const MC_TOPICS: QuizTopic[] = [
  {
    id: 'mc1', track: 'Management Consulting', color: '#00C9A7',
    title: 'Profitability Framework',
    sub: 'Revenue drop, cost increase, margin analysis',
    scenario: { ico: '📉', text: '<strong>ChainBite</strong> — 120-outlet fast food chain in India. Net profit margin went from 14% → 6% in 18 months. The CEO has hired your firm. You have 30 minutes to structure your approach and present initial hypotheses.' },
    questions: [
      { q: 'Opening structure for this profitability case?', opts: ['Jump to cost-cutting immediately','Split into Revenue and Cost. Revenue = Volume × Price. Cost = Fixed + Variable. Identify which changed first.','Ask about competitor strategies first','Look at employee satisfaction surveys'], ans: 1, exp: '<strong>Profitability = Revenue − Cost</strong> is the universal opening. Always bifurcate first: did revenue drop, costs rise, or both? Then drill. This opening signals consulting competence immediately.' },
      { q: 'Revenue is flat but costs increased 40%. CEO: "We haven\'t changed recipes or suppliers." Next investigation?', opts: ['Reduce staff immediately','Segment costs: which specific cost line increased? Rent? Delivery? Raw materials? Labour?','Change the menu','Open more outlets to spread fixed costs'], ans: 1, exp: '<strong>Cost segmentation</strong> is step 2. "Costs increased" is not actionable. Common culprits in food chains: edible oil inflation, Swiggy/Zomato commissions, rent increases, labour cost from minimum wage changes. Each has a different fix.' },
      { q: '35% of revenue now comes through Swiggy/Zomato (25-30% commission). 18 months ago: 10% of revenue. Core insight?', opts: ['Delivery is bad — stop it','The channel mix shift is the primary driver: delivery growth at 25-30% commission is directly compressing margin','Swiggy is to blame — sue them','Open cloud kitchens to compensate'], ans: 1, exp: 'Classic <strong>revenue mix shift</strong>. If delivery went from 10% → 35% of revenue, and delivery margin is ~15% lower than dine-in (commissions), the blended margin falls significantly even though absolute revenue held.' },
      { q: 'Recommendation: launch a ChainBite direct app with 10% discount vs Swiggy. Financial analysis to present?', opts: ["A feelings-based argument it 'seems right'",'Break-even analysis: at what % of delivery orders shifting to direct does margin recover? Compare app cost vs annual commission saving.','Just show competitor apps','A risk matrix only'], ans: 1, exp: '<strong>Break-even analysis</strong>: If delivery revenue is ₹50Cr, Swiggy commission ~₹13Cr. App development ₹1.5Cr. If 30% of orders shift direct (saving ₹4Cr in commissions), app pays back in 4.5 months. Always quantify.' },
      { q: 'CFO: "Our analysis says customers won\'t switch apps." How do you handle this?', opts: ['Agree with the CFO immediately','Acknowledge the risk, present evidence (case studies of F&B brands with 20-40% shift), propose a 60-outlet pilot before full rollout','Leave the meeting','Double down without evidence'], ans: 1, exp: '<strong>Handle pushback</strong>: (1) acknowledge as legitimate, (2) bring evidence not assertion, (3) reduce risk via pilot. "Let\'s pilot in 60 outlets for 90 days and measure" is almost always accepted by a risk-averse CFO.' },
    ],
  },
  {
    id: 'mc2', track: 'Management Consulting', color: '#00C9A7',
    title: 'Market Entry Framework',
    sub: 'New market, new geography, entry strategy',
    scenario: { ico: '🌏', text: '<strong>PureBreeze</strong> — Indian air purifier brand (₹400Cr revenue, strong in South India). CEO wants to enter <strong>Bangladesh</strong> in 18 months. A competitor entered last year and is struggling. Your firm has been hired to evaluate: should they enter, and if so, how?' },
    questions: [
      { q: '3-part framework for this market entry case?', opts: ['Product pricing, distribution, advertising','Market attractiveness (size, growth, competition) + Company capability to win + Entry strategy (build/buy/partner)','Bangladesh regulations + competitor analysis + PR','Finance model + HR plan + marketing plan'], ans: 1, exp: '<strong>Market Entry = Attractive? + Can We Win? + How?</strong> This structure also lets you recommend "don\'t enter" with rigour if Part 1 or 2 says no.' },
      { q: 'Bangladesh air purifier market: ₹180Cr, growing 22% YoY, 3 local players with weak brand equity, high Dhaka pollution. What do you conclude?', opts: ['Too small — don\'t enter','Attractive: growing market, weak competition, clear demand driver. Worth investigating PureBreeze\'s fit.','Need more data before any view','Bangladesh is risky — always avoid'], ans: 1, exp: '<strong>Synthesise, don\'t just list facts.</strong> Market is attractive: growing to ₹450Cr+ in 3 years at 22% CAGR, weak competition, real demand driver. A good consultant forms a view immediately: "Market is attractive. Question is whether we can win."' },
      { q: "PureBreeze's brand is unknown in Bangladesh. IndoorAir (competitor) entered via distributor and is losing money — distributor has no incentive to push the brand. Your recommendation?", opts: ['Use the same distributor model as IndoorAir','Joint Venture with a local Bangladeshi conglomerate with retail distribution + brand credibility','Start from zero — full owned subsidiary','Wait 3 more years'], ans: 1, exp: '<strong>Learning from competitor failure</strong>: IndoorAir\'s problem = distributor incentive misalignment. A JV with a local partner who has retail relationships and local brand trust solves this. PureBreeze brings product quality + manufacturing. Shared risk.' },
      { q: 'CEO: "Year 1 Bangladesh revenue target?" Market: ₹180Cr, PureBreeze targets 8% share, avg price ₹8,000/unit. Total market units?', opts: ['1,800 units','18,000 units','1,200 units','900 units'], ans: 1, exp: '<strong>Total market units = ₹180Cr ÷ ₹8,000 = 2,25,000 units.</strong> 8% of 2,25,000 = <strong>18,000 units</strong>. Show arithmetic clearly — always verify before presenting. A ₹20L error in a proposal is a credibility-killer.' },
      { q: "CEO: 'What's the single biggest risk to this market entry?' Your answer:", opts: ['Currency risk','Joint venture partner misalignment on brand positioning — if partner discounts PureBreeze to move volume, it permanently damages brand equity in Bangladesh','Political risk','Supply chain disruption'], ans: 1, exp: 'Flag the <strong>strategic risk</strong>, not generic operational ones. If the partner discounts 40% to hit revenue targets, PureBreeze is permanently positioned as mid-market in Bangladesh — premium recovery becomes impossible. Include a brand governance clause in the JV agreement.' },
    ],
  },
  {
    id: 'mc3', track: 'Management Consulting', color: '#00C9A7',
    title: 'Operations & Process Improvement',
    sub: 'Bottlenecks, Lean/TOC, efficiency, cost reduction',
    scenario: { ico: '🏭', text: '<strong>PackRight Industries</strong> manufactures corrugated packaging for e-commerce. On-time delivery fell from 94% → 78% in one year. A key e-commerce client is threatening to switch. COO has 45 days. Your firm has been brought in.' },
    questions: [
      { q: 'Your first action in an operations turnaround engagement is:', opts: ['Immediately propose a new ERP system','Map the end-to-end process: order receipt → production → quality → dispatch. Find where the 16% OTD drop is occurring.','Hire more staff','Benchmark competitors'], ans: 1, exp: '<strong>Process mapping before solution</strong>. The 16% OTD drop could be: order entry delays, raw material shortages, machine downtime, QC rejections, or dispatch scheduling. Until you map and measure each stage, any recommendation is a guess.' },
      { q: 'Production averages 4.2 days per batch vs 3-day commitment. Machine Line 3 is at 98% utilisation; others are at 65%. Bottleneck?', opts: ['The raw material supply','Machine Line 3 — it is the system\'s constraint and everything waits for it','The dispatch team','The order management system'], ans: 1, exp: '<strong>Theory of Constraints</strong>: the bottleneck is the resource at >90% utilisation while others are idle. Everything queues at Line 3. Total output is capped by Line 3 even if all other machines speed up.' },
      { q: 'Machine Line 3 reconfiguration (setup) averages 4 hours. Industry benchmark: 45 minutes. Which Lean tool addresses this?', opts: ['Six Sigma DMAIC','SMED (Single Minute Exchange of Die) — converting internal setup to external, reducing changeover time','5S workplace organisation','Kanban replenishment'], ans: 1, exp: '<strong>SMED</strong> converts "internal" setup (machine stopped) to "external" setup (preparation done while machine runs). 4h → 45min is achievable. Adds ~3 hours of productive capacity per changeover — significant at 2–3 changeovers/day.' },
      { q: 'Programme cost: ₹60L. Changes will recover 12% OTD, reducing penalty clauses by ₹2.8Cr/year. Payback period?', opts: ['12 months','About 2.6 months','6 months','1.5 years'], ans: 1, exp: '<strong>Payback = Cost ÷ Annual Benefit</strong> = ₹60L ÷ ₹280L/year = 0.214 years = <strong>~2.6 months</strong>. Present this prominently — a CFO rarely rejects a 2.6-month payback. Also mention: improved OTD could recover the at-risk client worth ₹15-20Cr revenue annually.' },
      { q: 'You present findings. COO: "The plant manager says SMED won\'t work here because our machines are custom." Response?', opts: ['Agree — abandon SMED','Acknowledge the constraint, propose a 2-week SMED pilot on 1 product line to test feasibility before full rollout','Say the plant manager is wrong','Change the recommendation entirely'], ans: 1, exp: '<strong>Handling technical objections</strong>: never abandon a sound recommendation on one person\'s assertion, but don\'t dismiss domain knowledge. "Let\'s pilot on 1 product line. If setup time drops by 50%, the business case holds. If not, we\'ll have data and pivot."' },
    ],
  },
  {
    id: 'mc4', track: 'Management Consulting', color: '#00C9A7',
    title: 'M&A & Growth Strategy',
    sub: 'Synergies, valuation, due diligence, integration',
    scenario: { ico: '🤝', text: '<strong>MedCore Diagnostics</strong> (₹600Cr, 80 labs, Tier 1 cities) is considering acquiring <strong>VitalTest</strong> (₹180Cr, 120 labs, Tier 2/3 cities). Deal value: ₹900Cr (5× VitalTest revenue). Board wants: Is this a good deal? What synergies? What risks?' },
    questions: [
      { q: 'Your M&A evaluation framework starts with:', opts: ['Check immediately if the price is too high','Strategic rationale first — does VitalTest advance MedCore\'s strategy? Then synergies. Then valuation check.','Financial model only','Talent assessment'], ans: 1, exp: '<strong>Strategic rationale → synergies → valuation</strong>. Valuation without strategic rationale is why many acquisitions fail. VitalTest\'s Tier 2/3 presence fits MedCore\'s geographic expansion strategy. Confirm this before modelling.' },
      { q: 'MedCore buys reagents at ₹850/test, VitalTest at ₹1,100/test. Combined volume qualifies for ₹720/test. MedCore does 5M tests/year, VitalTest 1.5M. Annual procurement synergy?', opts: ['₹15Cr','₹57Cr','₹65Cr','₹122Cr'], ans: 3, exp: '<strong>VitalTest savings:</strong> 1.5M × (₹1,100−₹720) = ₹57Cr. <strong>MedCore savings:</strong> 5M × (₹850−₹720) = ₹65Cr. <strong>Total = ₹122Cr/year.</strong> Always calculate both sides of a procurement synergy.' },
      { q: "Board: 'What's the biggest integration risk?' You say:", opts: ['IT system differences','Culture and talent: VitalTest is family-run with 10 years of loyal doctors. Key people will leave if integration is too aggressive — taking doctor relationships with them.','Branding confusion','Lab equipment incompatibility'], ans: 1, exp: '<strong>People and relationships</strong> are #1 M&A integration risk in services businesses. VitalTest\'s diagnostic value comes from doctor referral relationships. If founders and senior staff leave, they take the network. Recommend retention bonuses and founder earnout structure.' },
      { q: 'Deal at 5× VitalTest revenue (₹900Cr). Comps are at 3–4× revenue. CFO asks if ₹900Cr is justified. Your analysis:', opts: ['5× is market rate — just pay it','Quantify synergies NPV. If combined procurement + cross-sell synergies exceed ₹250Cr NPV, the premium over 4× (₹180Cr) is justified.','Refuse to value and say it depends','Just negotiate down to 3×'], ans: 1, exp: '<strong>Synergy-adjusted valuation</strong>: comps at 3–4× = ₹540–720Cr. MedCore paying ₹180–360Cr premium. Premium is justified only if synergies NPV > premium. If ₹122Cr procurement synergy alone (at 12% discount over 5 years) is ~₹440Cr NPV, the premium is clearly justified.' },
      { q: 'MedCore wants to migrate VitalTest\'s 120 labs onto its LIMS. IT head says 18 months. You advise:', opts: ['Rush it in 3 months','Run dual systems for 6 months while mapping data, then migrate in tranches of 20 labs — pilot first, scale after proving no service disruption','Immediately shut down VitalTest\'s system','Build a new system for both'], ans: 1, exp: '<strong>Phased migration</strong> is the safe approach for operational systems in a services business. A failed LIMS migration = lost test results = liability and patient harm. Pilot 20 labs, verify data integrity, train staff, then scale.' },
    ],
  },
  {
    id: 'mc5', track: 'Management Consulting', color: '#00C9A7',
    title: 'Guesstimation & Market Sizing',
    sub: 'Estimation, mental math, structured approximation',
    scenario: { ico: '🔢', text: 'You are in a McKinsey first-round interview. The interviewer says: <strong>"How many Salesforce CRM licences are sold in India every year?"</strong> You have 20 minutes.' },
    questions: [
      { q: 'What is the FIRST thing you do?', opts: ['State a number immediately',"Clarify scope: 'By Salesforce licences, should I include all clouds or just Sales Cloud? New licences or renewals+new?'",'Ask for a calculator','Say this is impossible to estimate'], ans: 1, exp: '<strong>Clarify before estimating.</strong> Shows consulting maturity. "Salesforce licences" is ambiguous — Sales Cloud? All clouds? New vs renewal? Professional vs Enterprise tier? This also buys 30 seconds to structure. Always clarify.' },
      { q: 'Your segmentation: Large enterprises (>500 employees), Mid-market (50–500), SMB (<50). Which segment do you prioritise?', opts: ['SMB — there are millions of them','Large + Mid-market — Salesforce adoption is driven by companies with structured sales teams and IT budgets. SMBs mostly use free/cheap tools.','Only large enterprises','All segments equally'], ans: 1, exp: "<strong>Target the right segment first.</strong> Salesforce's core market: structured sales processes, IT budget, multiple sales reps = Large + Mid-market. India has ~8,000 large companies, ~150,000 mid-market. SMB adoption is low — ZohoOne and Excel dominate." },
      { q: '8,000 large companies (40% use SF, avg 200 seats), 150,000 mid-market (5% use SF, avg 30 seats). Total licences?', opts: ['300,000','865,000','640,000','1,200,000'], ans: 1, exp: '<strong>Large:</strong> 8,000 × 40% × 200 = 640,000 seats. <strong>Mid-market:</strong> 150,000 × 5% × 30 = 225,000 seats. <strong>Total ≈ 865,000 licences.</strong> Show your math step by step. The interviewer cares about HOW you got there.' },
      { q: "Interviewer: 'Your estimate seems high.' How do you respond?", opts: ["Immediately change your number","Walk through your assumptions: 'My key assumptions are 40% large enterprise adoption and 200 seats avg. If adoption is actually 25%, the estimate drops to ~640K. Which assumption do you think needs revisiting?'",'Defend it emotionally','Say you don\'t know'], ans: 1, exp: "<strong>Never capitulate immediately</strong> — this tests intellectual confidence. Walk through sensitivity: 'If I change assumption X, output changes by Y.' Invite the interviewer's pushback: 'Which assumption seems off to you?'" },
      { q: "5 minutes left. Interviewer: 'What would make this market grow 2× in 5 years?' You identify:", opts: ['Salesforce lowering prices','Continued formalisation of Indian SMEs + GST-driven need for digital records + post-COVID remote sales team management driving CRM adoption across mid-market','Foreign investment in India','Salesforce hiring more sales reps'], ans: 1, exp: '<strong>End with insight, not just a number.</strong> Structural drivers: GST forces companies to organise sales data, post-COVID normalisation of remote selling, rising competition driving pipeline visibility need. This separates a consultant\'s estimate from an accountant\'s.' },
    ],
  },
]

export const COMM_TOPICS: QuizTopic[] = [
  {
    id: 'cs1', track: 'Communication', color: '#9B7FFF',
    title: 'Answering "Tell Me About Yourself"',
    sub: 'BLUF structure, narrative arc, 90-second version',
    scenario: { ico: '🎤', text: 'You are in the first minute of an interview at <strong>Deloitte Digital</strong> for a Salesforce Functional Consultant role. The partner says: "So, tell me about yourself."' },
    questions: [
      { q: 'Which opening is BEST for a Deloitte Consulting interview?', opts: ["'I was born in Odisha and did my schooling before joining NIT Rourkela…'","'I'm a Salesforce functional consultant at Mindsprint with an IIT + IIM background. I specialise in B2B CRM solutions and pre-sales. Most recently, I designed the Salesforce architecture for a multi-seller B2B marketplace — which I'd love to tell you more about.'",'I have 5 years of experience in technology and recently completed my MBA.','I\'m not sure where to start, but I\'ll try to summarise my background.'], ans: 1, exp: "<strong>BLUF in action.</strong> Option B opens with: role, credentials, specialisation, and a specific achievement that creates curiosity. The interviewer now wants to hear about the B2B marketplace — you've already set the agenda." },
      { q: "After your intro, the interviewer says 'Interesting — tell me more about the B2B marketplace project.' This happened because:", opts: ['Luck','You deliberately mentioned a specific, intriguing project to make them ask — this is called a hook','The interviewer is curious by nature','You were lucky with the specific interviewer'], ans: 1, exp: "<strong>The hook technique:</strong> mention something specific and slightly incomplete in your intro. 'B2B marketplace with multi-seller architecture' is a hook — technical enough to seem impressive, broad enough to need elaboration. This is deliberate narrative control." },
      { q: "You've been explaining the marketplace for 3 minutes. The interviewer's eyes are glazing. What do you do?", opts: ["Keep going — the detail shows depth","Stop and ask: 'I want to make sure I'm giving you the right level of detail — should I go deeper on the technical architecture or the business outcomes?'",'Speed up to cover more ground','Apologise and start over'], ans: 1, exp: "<strong>Reading the room</strong>: 3 minutes is too long unless asked for depth. Stopping and checking is confident, not weak. 'Business outcomes or technical architecture?' tells you what they care about — and you tailor the rest." },
      { q: "Interviewer: 'What's your biggest weakness?' You say:", opts: ["'I have no weaknesses'","'I'm a perfectionist' (classic non-answer)","'In my first year at TCS, I struggled with stakeholder communication. I've since actively worked on this through the IIM curriculum and my current pre-sales role, where stakeholder communication is 70% of the job.'",'I find case interviews difficult'], ans: 2, exp: "<strong>Weakness answer formula:</strong> real weakness + evidence you're aware of it + specific actions taken to improve + evidence of progress. Option C is real, shows self-awareness, and demonstrates growth. 'Perfectionist' signals inauthenticity." },
      { q: "Partner: 'Do you have any questions for me?' You say:", opts: ["'No, I think everything was covered'","'What are the typical growth paths for someone who joins at this level?'","'What does success look like for someone in this role in the first 90 days, and what would make you say at the end of year 1 that this hire was a great decision?'",'What is the salary range?'], ans: 2, exp: "<strong>Option C is exceptional.</strong> It shows you're thinking about their success, not just your job offer. It prompts the partner to articulate success criteria — and if their answer aligns with your strengths, say so immediately: 'That's interesting — in my Mindsprint role, I've done exactly that.'" },
    ],
  },
  {
    id: 'cs2', track: 'Communication', color: '#9B7FFF',
    title: 'Handling Tough Interview Questions',
    sub: 'Pushback, curve balls, pressure situations',
    scenario: { ico: '🔥', text: "You're in a final round interview at <strong>EY Parthenon</strong> for a Consultant role. The interviewer is probing hard. These are real questions asked to IIM candidates." },
    questions: [
      { q: "Interviewer: 'You have a strong tech background but no prior consulting experience. Why should we hire you over someone from IIM Ahmedabad who has done a consulting internship?'", opts: ["'I agree, they are more qualified than me'","'My combination of IIT-level technical depth + IIM business training + 2.5 years of actual client delivery at TCS is rare in consulting candidates. I've already done the work consultants are hired to do — I just did it without the consulting label. Most consulting interns drafted decks. I delivered a $300K project.'",'I will work harder than anyone else',"'Consulting can be learned — my background doesn't matter'"], ans: 1, exp: "<strong>Reframe the comparison.</strong> Don't accept the interviewer's framing. Your frame: real delivery experience > internship. Quantify: $300K project, 3,600 projects automated, 50% lead conversion. These are outcomes, not learning experiences." },
      { q: "'Your IIM Raipur rank is not as well-known as IIM A or B. Doesn't that concern you?' Correct response:", opts: ['Agree and apologise',"'My GPA of 80.24% places me in the top cohort at IIM Raipur, which consistently places into MBB and Big4. More relevant: consulting firms hire for structured thinking and client management — both of which I can demonstrate right now, in this conversation, not through my college's ranking.'",'Rankings don\'t matter',"'IIM Raipur is actually better than IIM A'"], ans: 1, exp: "<strong>Acknowledge + pivot to evidence.</strong> Don't argue rankings. Pivot: 'What matters is what I can do in this role.' Then offer proof: GPA, outcomes, specific projects. Interviewers asking this are often testing how you handle pressure." },
      { q: "You answered a case and the partner says 'That's completely wrong.' What do you do?", opts: ["Immediately agree: 'You're right, I was wrong'","Pause, then: 'Could you help me understand where my reasoning broke down? I'd like to walk through my logic again — step 2 assumed X because of Y. Could you point to where that assumption fails?'",'Start a completely different framework','Get defensive and argue'], ans: 1, exp: "<strong>Grace under pressure.</strong> If you genuinely erred, ask to understand it — shows coachability. If you're confident, respectfully ask for the specific breakdown — shows intellectual confidence. 'That's wrong' is a classic pressure test in final rounds." },
      { q: "'In 5 years, do you see yourself still in consulting or moving to industry?'", opts: ["'Definitely consulting forever'","'Definitely industry — consulting is just a stepping stone'","'My goal is to build deep expertise in technology-led business transformation. Consulting is the fastest environment to do that. In 5 years, I want to be leading client engagements independently. Whether that's in consulting or industry depends on the opportunities — but right now, this path is exactly what I want.'",'I have no idea'], ans: 2, exp: "<strong>Honest and ambitious, not evasive.</strong> Option C says: I'm committed to the work (transformation consulting), not just the brand name. It's honest about optionality while showing clear focus on the immediate opportunity. 'Forever' sounds naive. 'Stepping stone' sounds disloyal." },
      { q: "'You worked at TCS for 2.5 years and left for an MBA. Did you leave because you were underperforming?'", opts: ["'I had to leave because the role wasn't a good fit'",'I received A-band (top 10%) ratings for 3 consecutive years at TCS — the records show the opposite. I left because I wanted to add business and strategy depth to my technical foundation, which the MBA provided. TCS gave me delivery credibility; IIM Raipur gave me the business lens I needed for consulting.',"'TCS was not a good company'",'The pay was too low'], ans: 1, exp: "<strong>Lead with evidence, not defensiveness.</strong> 'Top 10% ratings for 3 years' preempts the implication immediately. Then explain the positive reason you left. This also doubles as a concise pitch: technical depth (TCS) + business breadth (IIM) = exactly what consulting firms want." },
    ],
  },
  {
    id: 'cs3', track: 'Communication', color: '#9B7FFF',
    title: 'Structuring Case Interviews',
    sub: 'Opening structure, hypothesis-led thinking, closing',
    scenario: { ico: '📊', text: "You are 2 minutes into a profitability case at <strong>PwC Consulting</strong>. Prompt: 'Our client is a hospital chain with 12 locations. Profits have declined 30% in 2 years. What would you do?' You've been quiet for 30 seconds." },
    questions: [
      { q: 'After 30 seconds of thinking, your opening line is:', opts: ["'This is a complex problem.'",'I\'d like to structure this as: (1) Revenue — has patient volume or average revenue per patient changed? (2) Costs — are fixed or variable costs the driver? (3) Mix — has the type of care shifted? I\'ll start with Revenue. Is that a reasonable structure?',"'Let me just start asking questions.'",'I think costs are the problem.'], ans: 1, exp: '<strong>Signposting + structure + hypothesis + checking.</strong> Perfect case opening: (1) shows a framework, (2) names components, (3) proposes where to start, (4) checks with interviewer. "Is that a reasonable structure?" is collaborative, not weak.' },
      { q: "Interviewer: 'Revenue is fine. Costs have increased significantly.' You say:", opts: ["'So costs are the problem. Let's cut staff.'","'Within costs, I'd like to separate: (1) Fixed costs — rent, equipment depreciation, management salaries. (2) Variable costs — medical supplies, contract staff, medicines. Which category has driven the increase?'",'Costs are always the problem in healthcare.',"'Let me look at the revenue side again.'"], ans: 1, exp: "<strong>Never stop at the first level.</strong> 'Costs increased' has two buckets. Fixed: hard to cut quickly. Variable: linked to volume or operational inefficiency. By asking which bucket, you show depth and avoid jumping to 'cut staff' — often the wrong answer." },
      { q: 'Medical supply costs increased from 28% to 41% of revenue. Everything else stable. Your hypothesis?', opts: ['The hospital is buying too much','Either (A) procurement inefficiency — not leveraging group purchasing power across 12 locations, or (B) case mix shift — more high-cost procedures, or (C) supplier price inflation. Test these in order.','The doctors are wasting supplies','Reduce the number of procedures'], ans: 1, exp: '<strong>Three hypotheses, one conclusion.</strong> A 13-point jump in medical supply cost % is structural, not noise. Procurement (bulk discounts across 12 locations), case mix (procedure types changed), inflation (supplier price trends) — exhaustive and testable.' },
      { q: '12 hospitals each buy supplies independently. Hospital 1 pays ₹800/unit for surgical gloves; Hospital 7 pays ₹1,200/unit. How do you present the fix?', opts: ["'Obviously they should centralise procurement'",'The data shows a 50% price variance for identical supplies across locations, indicating no group purchasing leverage. Centralising procurement through a Group Purchase Organisation could reduce supply costs by 20–30%, recovering ₹8–12Cr annually based on current spend.',"'They should merge the hospitals'",'This is a supply chain issue, not a strategy issue'], ans: 1, exp: "<strong>Quantify the recommendation.</strong> 'Obviously centralise' is what a non-consultant says. A consultant says: here's the size of the opportunity (₹8–12Cr), here's the mechanism (GPO), here's why it's the best first action (high impact, low disruption vs staff cuts)." },
      { q: "Interviewer: 'Please summarise your findings.' Your response:", opts: ['Re-explain everything from the beginning','The 30% profit decline is driven by a 13-point increase in medical supply cost % of revenue — not a revenue problem. Root cause: decentralised procurement across 12 hospitals, leaving significant group purchasing power unused. Immediate recommendation: centralise via a GPO, estimated ₹8–12Cr annual saving. Two supporting actions: standardise preferred supplier lists, and track supply cost per procedure monthly. Prioritise the GPO in the first 90 days.','List all the questions you asked','Say you need more time'], ans: 1, exp: '<strong>The perfect case close:</strong> (1) one-sentence diagnosis, (2) root cause, (3) primary recommendation with number, (4) supporting actions, (5) prioritised timeline. The interviewer should be able to replay your closing to the client and have a complete story.' },
    ],
  },
]

export const ALL_TOPICS: QuizTopic[] = [...SF_TOPICS, ...MC_TOPICS, ...COMM_TOPICS]
