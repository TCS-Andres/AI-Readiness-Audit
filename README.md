# AI Readiness Audit

A mobile-first quiz funnel for The Creative Strategist. Visitors answer 7 quick questions, leave their contact info, and get a personalized AI Readiness Score with a booking CTA. Built for QR codes at BNI meetings, workshops, and social traffic.

**Flow:** Welcome -> 7 questions (one per screen, auto-advance) -> lead gate -> results page with animated score gauge, personalized opportunities, and a Calendly embed.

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

All copy lives in one file: `src/lib/content.ts`. Questions, answer options, point values, tier copy, opportunity callouts, industry lines, lead gate copy, and results page copy. Components never hardcode copy, so edits there are all you need.

Related logic, if you ever change the structure:

- Scoring, tiers, and callout selection: `src/lib/scoring.ts`
- Email templates: `src/lib/emails.ts`
- Supabase columns: `supabase/schema.sql` and the record mapping in `src/app/api/submit/route.ts`

Writing rule for all copy: no em dashes. Use commas, colons, or periods.

## Scoring reference

- Q2 to Q5 are scored 0 to 3 points each, 12 max.
- Display score = round(total / 12 * 100).
- Tiers by points: 0 to 4 Untapped, 5 to 8 In Motion, 9 to 12 At the Edge.
- Opportunity cards: the two lowest-scoring questions (ties break Q3, Q4, Q5, Q2), plus a third card for the Q6 priority when the first two do not already cover it.
