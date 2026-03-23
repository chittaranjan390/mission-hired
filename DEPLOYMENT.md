# Mission: Hired — Deployment Guide
## From zero to live in ~30 minutes

---

## STEP 1 — Supabase Setup (10 min)

### 1.1 Create a Supabase project
1. Go to https://supabase.com → Sign up / Log in
2. Click **New Project**
3. Name: `mission-hired`
4. Database password: generate a strong one and save it
5. Region: **South Asia (Mumbai)** — closest to you
6. Click **Create new project** — wait ~2 minutes

### 1.2 Run the schema
1. In your Supabase dashboard, click **SQL Editor** in the left sidebar
2. Click **New query**
3. Open the file `schema.sql` from this project
4. Paste the entire contents into the editor
5. Click **Run** (Ctrl+Enter)
6. You should see: "Success. No rows returned"

### 1.3 Get your API keys
1. Go to **Project Settings** → **API**
2. Copy these three values — you'll need them in Step 3:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon / public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role / secret key** → `SUPABASE_SERVICE_ROLE_KEY`
   ⚠️  Never expose the service_role key in client-side code

### 1.4 Set up Google OAuth
1. In Supabase: go to **Authentication** → **Providers**
2. Find **Google** → Enable it
3. You need a Google OAuth Client:
   - Go to https://console.cloud.google.com
   - Create a new project (or use an existing one)
   - Go to **APIs & Services** → **Credentials** → **Create Credentials** → **OAuth 2.0 Client ID**
   - Application type: **Web application**
   - Authorised redirect URIs — add:
     ```
     https://your-project.supabase.co/auth/v1/callback
     ```
     (Replace `your-project` with your actual Supabase project ref)
4. Copy the **Client ID** and **Client Secret** back into Supabase's Google provider settings
5. Click **Save**

---

## STEP 2 — Resend Setup (3 min)

### 2.1 Create a Resend account
1. Go to https://resend.com → Sign up (free tier: 3,000 emails/month)
2. Go to **API Keys** → **Create API Key**
3. Name it `mission-hired`
4. Copy the key → `RESEND_API_KEY`

### 2.2 Verify your sending domain (or use Resend's)
- **Quickest path**: use `onboarding@resend.dev` as your from address (free, no domain needed)
  → Set `RESEND_FROM_EMAIL=onboarding@resend.dev`
- **Proper path**: add your own domain in Resend → Domains → Add Domain → follow DNS setup
  → Set `RESEND_FROM_EMAIL=digest@yourdomain.com`

---

## STEP 3 — Local Setup (5 min)

### 3.1 Clone / copy this project
```bash
# If you have git:
cd ~/Projects
mkdir mission-hired && cd mission-hired
# Copy all the generated files into this directory

# Install dependencies:
npm install
```

### 3.2 Create your .env.local file
```bash
cp .env.local.example .env.local
```

Open `.env.local` and fill in every value:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=onboarding@resend.dev
DIGEST_TO_EMAIL=chittaranjansahu39000@gmail.com
NEXT_PUBLIC_APP_URL=http://localhost:3000
CRON_SECRET=any-random-string-you-make-up
```

### 3.3 Run locally
```bash
npm run dev
```
Open http://localhost:3000 → you should see the login page.
Click "Continue with Google" → sign in → you're in.

---

## STEP 4 — Deploy to Vercel (10 min)

### 4.1 Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit — Mission: Hired"
# Create a new repo on github.com (name: mission-hired)
git remote add origin https://github.com/YOUR_USERNAME/mission-hired.git
git push -u origin main
```

### 4.2 Deploy on Vercel
1. Go to https://vercel.com → Log in with GitHub
2. Click **Add New Project**
3. Import your `mission-hired` repository
4. Framework: **Next.js** (auto-detected)
5. Click **Environment Variables** — add all variables from your `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL
   NEXT_PUBLIC_SUPABASE_ANON_KEY
   SUPABASE_SERVICE_ROLE_KEY
   RESEND_API_KEY
   RESEND_FROM_EMAIL
   DIGEST_TO_EMAIL
   NEXT_PUBLIC_APP_URL     ← set to your Vercel URL, e.g. https://mission-hired.vercel.app
   CRON_SECRET
   ```
6. Click **Deploy**
7. Wait ~60 seconds for build to complete

### 4.3 Update Supabase redirect URL
After deploying, go back to Supabase → **Authentication** → **URL Configuration**:
- Add your Vercel URL to **Redirect URLs**:
  ```
  https://mission-hired.vercel.app/auth/callback
  ```
- Also add it to **Site URL**: `https://mission-hired.vercel.app`

### 4.4 Update Google OAuth redirect
In Google Cloud Console → your OAuth 2.0 Client → add:
```
https://your-project.supabase.co/auth/v1/callback
```
(This should already be there from Step 1.4 — just verify)

---

## STEP 5 — Verify Everything Works

### Checklist:
- [ ] Login with Google works
- [ ] Dashboard loads with your name
- [ ] Check off a task → refreshing the page keeps it checked
- [ ] Complete a habit → it shows as done
- [ ] Run a quiz → score is saved and shown on the topic card
- [ ] Time heatmap shows today's activity after navigating around
- [ ] Backlog page loads (may be empty if you just started)

### Test the weekly digest manually:
```bash
# From your terminal, with the app running:
curl -H "Authorization: Bearer YOUR_CRON_SECRET" \
  https://mission-hired.vercel.app/api/weekly-digest
```
You should receive an email within 30 seconds.

---

## STEP 6 — Weekly Digest Cron (Automatic)

The `vercel.json` file already configures the cron:
```json
{
  "crons": [{
    "path": "/api/weekly-digest",
    "schedule": "0 14 * * 0"
  }]
}
```
This runs every **Sunday at 2pm UTC = 7:30pm IST**.
Vercel calls your API route automatically — no setup needed beyond deployment.

⚠️  Cron jobs require **Vercel Pro** or the free hobby plan (1 cron job is free on hobby).

---

## FILE STRUCTURE REFERENCE

```
mission-hired/
├── app/
│   ├── layout.tsx              ← Root layout with sidebar + TimeTracker
│   ├── page.tsx                ← Dashboard
│   ├── globals.css
│   ├── auth/
│   │   ├── login/
│   │   │   ├── page.tsx        ← Login page
│   │   │   └── LoginButton.tsx ← Google OAuth button
│   │   └── callback/route.ts   ← OAuth callback handler
│   ├── tasks/
│   │   ├── page.tsx
│   │   └── TasksClient.tsx
│   ├── habits/
│   │   ├── page.tsx
│   │   └── HabitsClient.tsx
│   ├── comm/
│   │   ├── page.tsx
│   │   └── CommClient.tsx
│   ├── backlog/
│   │   ├── page.tsx            ← Backlog page (server)
│   │   └── BacklogClient.tsx   ← Backlog UI (client)
│   ├── learn/
│   │   ├── sf/page.tsx
│   │   ├── mc/page.tsx
│   │   └── comm/page.tsx
│   ├── targets/
│   │   ├── page.tsx
│   │   └── TargetsClient.tsx
│   ├── prep/
│   │   ├── page.tsx
│   │   └── PrepClient.tsx
│   ├── notes/
│   │   ├── page.tsx
│   │   └── NotesClient.tsx
│   └── api/
│       ├── time-session/route.ts     ← Records page time
│       ├── weekly-digest/route.ts    ← Sunday email via Resend
│       └── backlog/route.ts          ← Backlog dismissal
├── components/
│   ├── Sidebar.tsx             ← Server: fetches counts
│   ├── SidebarClient.tsx       ← Client: active link highlighting
│   ├── TimeTracker.tsx         ← Invisible passive time recorder
│   ├── TimeHeatmap.tsx         ← GitHub-style activity heatmap
│   ├── LearnPage.tsx           ← Shared learn page server component
│   └── QuizGrid.tsx            ← Quiz cards + full quiz modal
├── lib/
│   ├── supabase/
│   │   ├── client.ts           ← Browser Supabase client
│   │   └── server.ts           ← Server + admin Supabase clients
│   ├── data.ts                 ← All 75 quiz questions + app data
│   └── backlog.ts              ← Backlog computation engine
├── middleware.ts               ← Auth protection on all routes
├── schema.sql                  ← Run once in Supabase SQL Editor
├── .env.local.example          ← Copy to .env.local and fill in
├── vercel.json                 ← Cron schedule
├── package.json
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## TROUBLESHOOTING

**"Error: Invalid API key"**
→ Double-check your `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`

**"OAuth redirect mismatch"**
→ Make sure the redirect URL in Google Cloud Console exactly matches
  `https://your-project.supabase.co/auth/v1/callback`

**"relation does not exist"**
→ You haven't run `schema.sql` yet, or it errored. Re-run it in Supabase SQL Editor.

**"Backlog shows wrong items"**
→ Check that `user_settings.start_date` is correct for your user.
  In Supabase Table Editor → `user_settings` → verify the date.

**Weekly digest not arriving**
→ Check your spam folder first.
→ Test manually: `curl -H "Authorization: Bearer CRON_SECRET" YOUR_URL/api/weekly-digest`
→ Check Vercel logs: Dashboard → your project → Functions → `/api/weekly-digest`

**Time not being tracked**
→ The `TimeTracker` component flushes on page change and tab hide.
  Check browser console for fetch errors to `/api/time-session`.

---

## GOING FURTHER (optional improvements after 30 days)

1. **Push notifications** — Supabase Edge Functions + Web Push API for daily habit reminders at 9am
2. **Mobile PWA** — add a `manifest.json` and service worker → install on your phone
3. **Interview calendar** — integrate Google Calendar API to log interview dates
4. **AI feedback** — pipe your SCAR stories through the Anthropic API for feedback
5. **Share with a study partner** — add multi-user support and peer case practice scheduling

---

Built with: Next.js 14 · Supabase · Tailwind CSS · Vercel · Resend
