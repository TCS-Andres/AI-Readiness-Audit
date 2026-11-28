# 8-System Audit (formerly AI Readiness Audit)

A mobile-first quiz funnel for The Creative Strategist. Visitors pick their industry, then answer 15 more questions written for that niche (one per system from the TCS 8 Systems Map, plus a pick-all-that-apply problems question, monthly volume, average value, team size, role, revenue and timeline), leave their contact info, and get a score, a status for each of their 8 systems, their bottleneck, and a next step routed by revenue. Built for QR codes at BNI meetings, workshops, and social traffic.

**Flow:** Welcome -> 16 questions (one per screen, auto-advance) -> lead gate -> results page with animated score gauge, bottleneck card (what it costs, AI employees, first steps), what-you-said vs. what-your-answers-show insight, all 8 systems with statuses, and a CTA routed by revenue ($1M+ gets the Calendly embed, under $1M gets first steps, an optional free resource, and an optional call).

## Tech stack

- Next.js (App Router) + Tailwind CSS + Framer Motion
- Supabase for lead storage (server-side service role key only)
- Resend for the internal notification email and the lead results email
- Calendly inline embed with name and email prefilled
- Deploys on Vercel, target domain: audit.mycreativestrategist.com

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create your env file:

   ```bash
   cp .env.example .env.local
   ```

   The app runs without any env vars: leads are not stored and emails are skipped (warnings are logged), but the full funnel and results page work. Fill in real values when you are ready to capture leads.

3. Run the dev server:

   ```bash
   npm run dev
   ```

   Open http://localhost:3000. Add `?src=test` to check source tracking.

## Supabase setup

1. Create a project at supabase.com (or reuse the existing TCS project).
2. Open the SQL Editor and run the contents of `supabase/schema.sql`. It creates the `audit_leads` table with row level security enabled, so only the service role key can touch it.
3. In Project Settings -> API, copy:
   - Project URL -> `SUPABASE_URL`
   - `service_role` secret -> `SUPABASE_SERVICE_ROLE_KEY`

The service role key is server-only. It is never exposed to the browser; inserts happen in the `/api/submit` route handler.

## Resend setup

1. Create an API key at resend.com -> `RESEND_API_KEY`.
2. For real sends from your own address, verify the `mycreativestrategist.com` domain in Resend (Domains -> Add Domain, then add the DNS records they give you). Until the domain is verified, keep `RESEND_FROM` as `The Creative Strategist <onboarding@resend.dev>`, which only delivers to your own Resend account email. After verification, set:

   ```
   RESEND_FROM=Andres Diaz <andres@mycreativestrategist.com>
   ```

3. `NOTIFY_EMAIL` is where the internal "new lead" email goes (defaults to andres@mycreativestrategist.com). The internal email has reply-to set to the lead, so you can reply straight from your inbox.

Note: the lead email loads the logo image from the deployed site URL, so logos only render once the app is deployed somewhere public.

## Deploy to Vercel

1. Push this folder to a Git repo and import it in Vercel (or run `npx vercel` from this directory).
2. Add the env vars from `.env.example` in Vercel -> Project -> Settings -> Environment Variables.
3. Deploy. Everything works on the `*.vercel.app` preview URL.
4. Custom domain: in Vercel -> Project -> Settings -> Domains, add `audit.mycreativestrategist.com`, then create the CNAME record Vercel shows you at your DNS provider.

## Source tracking

Append `?src=` to any link or QR code, for example:

- `audit.mycreativestrategist.com?src=bni`
- `audit.mycreativestrategist.com?src=workshop`
- `audit.mycreativestrategist.com?src=ig`

The value persists through the quiz and lands in the `source` column of each lead row. Missing param stores `direct`.

## Editing questions and copy

All copy lives in one file: `src/lib/content.ts`. Questions, answer options, point values, the 8 systems (bottleneck copy, leak math, AI employees, first steps), tier copy, priority insight copy, industry lines, lead gate copy, and results page copy. Revenue routing is the `routeToCall` flag on each revenue option. Components never hardcode copy, so edits there are all you need.

Related logic, if you ever change the structure:

- Scoring, statuses, tiers, bottleneck, insight and routing: `src/lib/scoring.ts` (checks: `npx tsx scripts/verify-scoring.ts`)
- Email templates: `src/lib/emails.ts`
- Supabase columns: `supabase/schema.sql` and the record mapping in `src/app/api/submit/route.ts`

Writing rule for all copy: no em dashes. Use commas, colons, or periods.

## Niches

Each industry answer maps to a niche file in `src/lib/niches/` (general, trades, construction, professional, wellness, hospitality, retail, realestate). A niche file holds, in that industry's words: the 7 priority answers, the 8 system questions and their 4 answers (weakest to strongest, scored 0 to 3), the monthly volume and average value questions with range midpoints, an optional revenue prompt (real estate asks for GCI), and the results copy for each system (hook, leak math, AI employees, first steps). `src/lib/quiz.ts` builds the question list for a niche. Changing the industry answer clears the later answers, since their wording changes.

To add a niche: copy `general.ts`, rewrite it, register it in `src/lib/niches/index.ts`, and add an industry option with that `niche` in `content.ts`. `verify-scoring` checks the structure and that every leak example adds up.

## Lead grade (internal only)

Every lead gets an A, B or C grade, shown first in the internal email subject and stored in `lead_grade` and `lead_score`. The lead never sees it. Weights live in `QUALIFICATION_WEIGHTS` in `src/lib/scoring.ts`:

- Fit, 0 to 3: revenue band.
- Authority, 0 to 2: role. Owners and partners get 2.
- Need, 0 to 3: how many systems are leaking.
- Urgency, 0 to 2: timeline.
- Size, 0 to 2: team size.

12 max. A is 9 or more, B is 6 to 8, C is 5 or less. The internal email also shows a rough monthly value (volume × average value, from range midpoints) to help size the opportunity.

## Scoring reference

- The 8 system questions score 0 to 3 points each, 24 max. Display score = round(total / 24 * 100).
- Status per system: 0 or 1 Leaking, 2 Held up by hand, 3 Running.
- Tiers by points: 0 to 9 Running on You, 10 to 17 Halfway Built, 18 to 24 Running on Systems.
- Bottleneck: the lowest-scoring system. Ties go to a system the lead picked as a problem, then to this order: Lead Response, Sales, Retention, Delivery, Owner, Marketing, Offer, Ideal Customer.
- Problems are pick all that apply ("not sure" stands alone). Insight: match (the bottleneck is on their list), mismatch (it is not), or unsure. The count of picks is stored as `pain_count`, a scope signal that is not part of the grade.
- Route: $1M and up, or "rather not say", goes to the call. Under $1M goes to the starter route. Set `NEXT_PUBLIC_STARTER_URL` to show a free resource button there.
