# AI Readiness Audit: Quiz Funnel Build Specification

## Project Overview

Build a Perspective.co-style quiz funnel for The Creative Strategist called the **AI Readiness Audit**. It is a mobile-first, one-question-per-screen quiz that scores a business owner's AI readiness, captures their contact info behind a lead gate before revealing results, and delivers a personalized results page that doubles as a mini landing page with a booking CTA.

**Primary use cases:** QR code destination at BNI meetings, workshops (BRANCHES B1), and social traffic. Traffic source is tracked via URL parameter.

**Target completion time for users:** under 2 minutes.

**Deliverable:** A complete, deployable Next.js application.

## Tech Stack (non-negotiable, matches existing TCS infrastructure)

- **Framework:** Next.js (App Router) + Tailwind CSS
- **Hosting:** Vercel
- **Database:** Supabase (lead storage)
- **Email:** Resend (notification to Andres + results email to lead)
- **Booking:** Calendly embed on results page
- **Domain target:** audit.mycreativestrategist.com (configure as Vercel custom domain; build should work on the Vercel preview URL in the meantime)

## Brand Standards (non-negotiable)

**Colors:**
- Deep Navy: `#1C192A` (primary background)
- Brand Orange: `#F28D3D` (primary accent, buttons, progress bar, selected states)
- Golden Yellow: `#FCDF09` (sparing highlight use only, e.g., score gauge accent)
- Accent Blue: `#2B69D8` (sparing use only)
- White: `#FFFFFF` (primary text on navy)

**Typography:**
- Headings: Quicksand (Bold/SemiBold), via Google Fonts / next/font
- Body: DM Sans (Regular/Medium), via Google Fonts / next/font

**Writing rule: NO EM DASHES anywhere in UI copy, emails, or generated content. Use commas, colons, periods, or restructure the sentence. Zero exceptions.**

**Logo:** White version on transparent background, provided in project assets. Display small in the header of every screen.

## UX Style (Perspective.co pattern)

- One question per screen, full viewport, centered content
- Large tappable answer cards (full-width on mobile, min 56px tall, generous padding)
- Tapping an answer auto-advances to the next question after a ~250ms selected-state animation (no "Next" button needed for single-select questions)
- Thin progress bar at top in Brand Orange, fills proportionally
- Back arrow (subtle, top-left) to revisit previous question
- Smooth slide/fade transitions between screens
- Mobile-first; must look excellent at 375px wide and scale gracefully to desktop
- Deep Navy background throughout, white text, orange accents
- No footer clutter during the quiz; keep every screen focused on one decision

## Funnel Flow

```
Welcome screen
  -> Q1 -> Q2 -> Q3 -> Q4 -> Q5 -> Q6 -> Q7
  -> Lead gate (contact form)
  -> [submit: save to Supabase, send both emails]
  -> Results page (score + personalized analysis + mini landing page + Calendly embed)
```

## Screen 0: Welcome

- Logo top-center
- Headline (Quicksand Bold): "How ready is your business for AI?"
- Subhead (DM Sans): "Answer 7 quick questions and get your personalized AI Readiness Score, plus the specific opportunities hiding in your business. Takes about 90 seconds."
- Button (Brand Orange, large): "Start My Audit"
- Small reassurance line under button: "Free. No tech knowledge needed."

## The 7 Questions

Single-select. Store both the answer label and its point value. Questions 2 through 5 are scored (0 to 3 points each, 12 max). Questions 1, 6, and 7 are unscored and drive personalization.

**Q1. What type of business do you run?** (unscored, sets `industry`)
- Health & wellness clinic
- Dental practice
- Med spa
- Home services
- Restaurant or food business
- Professional services (legal, accounting, consulting)
- Something else

**Q2. How is your business currently using AI?** (scored)
- Not at all (0)
- I have dabbled with ChatGPT here and there (1)
- We use a few tools, but nothing is connected (2)
- AI is built into how we operate every day (3)

**Q3. What happens when a lead calls or messages you after hours?** (scored)
- It goes to voicemail or nothing happens (0)
- We catch some of them the next day (1)
- We have some automated responses set up (2)
- Every lead gets an instant response, 24/7 (3)

**Q4. How much of your week goes to repetitive tasks that do not actually need you?** (scored, reverse-worded: more wasted time = lower score)
- Honestly, it feels like most of my week (0)
- Easily 10+ hours (1)
- A few hours here and there (2)
- Almost none, our operations run lean (3)

**Q5. How consistent is your marketing content?** (scored)
- What content? (0)
- We post when we find the time (1)
- Fairly regular, but it takes a lot of effort (2)
- Consistent and systemized (3)

**Q6. If AI could fix ONE thing in your business tomorrow, what would it be?** (unscored, sets `priority`)
- Capturing and converting more leads
- Getting my time back from repetitive work
- Better, more consistent marketing
- Honestly, I am not sure where to start

**Q7. How soon are you looking to act on this?** (unscored, sets `timeline`, this is the lead-temperature signal)
- As soon as possible
- Within the next 90 days
- Just exploring for now
- Mostly curious about my score

## Lead Gate (after Q7, before results)

Headline: "Your AI Readiness Score is ready."
Subhead: "Tell us where to send your full results."

Fields (all required):
- First name
- Last name
- Email
- Phone number, with trust line directly beneath the field: "So Andres can personally walk you through your results."
- Business name

Consent line above the submit button (small, required-by-design, no checkbox needed if worded as notice):
"By submitting, you agree to be contacted about your results."

Button (Brand Orange, large): "Show My Results"

Validation: inline, friendly. Email format check, phone accepts US formats loosely (strip to digits, require 10). Do not block on perfect formatting.

On submit:
1. Insert the lead record into Supabase
2. Fire the internal notification email to Andres via Resend
3. Fire the results email to the lead via Resend
4. Route to the results page

If the Supabase insert fails, still show results (never strand the user), but log the error and retry the insert once. Email sends should not block the results page render (fire-and-forget with error logging).

## Scoring Logic

- Total = Q2 + Q3 + Q4 + Q5 (range 0 to 12)
- Display as a score out of 100 for psychological weight: `displayScore = round(total / 12 * 100)`
- Tiers:
  - **0 to 4 points (0 to 39): Untapped**
  - **5 to 8 points (40 to 69): In Motion**
  - **9 to 12 points (70 to 100): At the Edge**

## Tier Copy (use exactly, including titles)

### Untapped (low)
Tier label on gauge: **Untapped**
Headline: "Your Score: {displayScore}/100. You are sitting on the biggest untapped opportunity in this audit."

Body:
"Right now, your competitors' AI is answering calls, following up with leads, and producing content while you are doing all of it manually. Every week this stays the same, you are paying for it in missed revenue, lost hours, or both. The good news: businesses starting from zero see the fastest, most visible wins, often within the first two weeks. But the gap between you and the businesses already using AI compounds monthly. The worst move available to you is waiting."

### In Motion (mid)
Tier label on gauge: **In Motion**
Headline: "Your Score: {displayScore}/100. You have started. Now the money is in the system."

Body:
"You have adopted AI, but adoption without a system is where most businesses get stuck, and where most of the money leaks out. Scattered tools, inconsistent use, no connection to revenue. You are in the most dangerous position of the three: you are paying for AI in time and subscriptions without capturing the return, and the longer the tools stay disconnected, the more workflow habits harden around the leaks. You do not need more tools. You need the system that makes the ones you have pay for themselves."

### At the Edge (high)
Tier label on gauge: **At the Edge**
Headline: "Your Score: {displayScore}/100. You are ahead. Here is how it stays that way."

Body:
"You have built a real advantage. Here is the uncomfortable part: an advantage this valuable does not maintain itself. AI capabilities are shifting every quarter, and what is working for you today is already being commoditized. The businesses that stay ahead treat AI like revenue infrastructure with strategy behind it, not a set-it-and-forget-it project. The question for you is not whether AI works. It is whether what you have built is still the best version of itself six months from now."

## Personalized Opportunity Callouts

Below the tier copy, show 2 to 3 "Your Biggest Opportunities" cards selected by this logic:

1. Take the user's two lowest-scoring questions among Q2 to Q5 (ties broken by this priority order: Q3, Q4, Q5, Q2).
2. Add a third card matching their Q6 priority if it is not already covered by the first two.

Callout copy bank (card title + one to two sentences each):

- **Q3 low (lead response):** "Every Lead Answered" / "Leads that reach out after hours are the easiest revenue you are currently losing. An AI response system answers every call and message instantly, 24/7, and books them before they call the next business on the list."
- **Q4 low (time drain):** "Get Your Week Back" / "The repetitive work eating your schedule is exactly what AI automations handle best. Most owners reclaim 5 to 15 hours per week, time that goes back into revenue-producing work or back into your life."
- **Q5 low (content):** "Marketing That Ships Itself" / "Consistent, on-brand content is a system problem, not a willpower problem. With your brand voice loaded into an AI content engine, publishing becomes a weekly rhythm instead of a monthly scramble."
- **Q2 low (no AI foundation):** "Start With a Foundation, Not a Tool" / "The businesses that win with AI do not start by buying software. They start by capturing their brand voice, offers, and customers in one place, then point AI at it. That foundation makes every tool you add later actually work."
- **Q6 = leads (if added as third):** "Your Priority: More Leads Converted" / "You said lead capture is the thing to fix first. That is usually the fastest path to measurable ROI, and the first system we would look at together."
- **Q6 = time (if added as third):** "Your Priority: Time Back" / "You said your time is the thing to fix first. The audit call will map exactly which of your weekly tasks can come off your plate first."
- **Q6 = marketing (if added as third):** "Your Priority: Consistent Marketing" / "You said marketing consistency is the thing to fix first. That is a solved problem with the right content system, and it is one of the fastest things to stand up."
- **Q6 = not sure (if added as third):** "Not Sure Where to Start? That Is the Point of the Call" / "Most owners are not sure, and guessing is expensive. The audit call exists to give you a clear, prioritized answer for your specific business."

## Industry Personalization Line

Directly under the tier body, one sentence keyed to Q1 (`industry`):

- Health & wellness: "For wellness clinics, the biggest AI wins usually start with answering every patient call and automating booking and follow-up."
- Dental: "For dental practices, the biggest AI wins usually start with capturing the calls your front desk physically cannot answer."
- Med spa: "For med spas, speed wins: the first practice to respond to a DM or call usually wins the client, and AI makes your response instant."
- Home services: "For home services, every missed call is a job that went to a competitor. AI call coverage is usually the fastest win."
- Restaurant: "For restaurants, AI usually pays for itself first in handling calls, reservations, and repetitive questions so your team can stay on the floor."
- Professional services: "For professional service firms, AI usually wins first at intake: qualifying leads and freeing billable hours from repetitive questions."
- Something else: "Whatever your industry, the playbook starts the same way: find where revenue or hours are leaking, then point AI directly at it."

## Results Page Structure (top to bottom)

1. **Score gauge:** Animated semicircular gauge, 0 to 100, needle/fill animates to their score on load. Brand Orange fill, Golden Yellow accent tick at their score. Tier label beneath in Quicksand Bold.
2. **Tier headline + body copy** (from tier copy above)
3. **Industry personalization line**
4. **"Your Biggest Opportunities" cards** (2 to 3, per callout logic)
5. **Mini landing page section**, headline: "Who is behind this audit?"
   - Photo placeholder for Andres headshot (asset provided), circular crop with Brand Orange ring
   - Copy: "I am Andres Diaz, founder of The Creative Strategist, a South Florida marketing consultancy helping business owners use AI to make money, save time, and grow. We are not a software company and we do not sell hype. Everything we build starts with your brand, your voice, and your numbers, a methodology we call the Master Brain, and every recommendation is measured against one question: does this make or save you money?"
   - Three quick value bullets (icon + short line):
     - "Strategy first: we diagnose before we prescribe"
     - "Done-for-you: you approve, we build, test, and manage"
     - "Money-first: measured in revenue and hours, not vanity metrics"
6. **CTA section**, headline: "Your score told you where you stand. The audit call tells you what to do about it."
   - Subhead: "Book your free AI Readiness Audit call. In 20 minutes, Andres will walk through your results and show you where AI can actually make or save you money in your business, and where it is not worth your time yet."
   - **Embedded Calendly inline widget** for `https://calendly.com/andres-hdw/30min` (use Calendly's inline embed; prefill name and email from the lead gate data via Calendly URL params)
7. **Footer:** logo, mycreativestrategist.com, andres@mycreativestrategist.com, copyright line

## Source Tracking

- Read `?src=` from the URL on the welcome screen (e.g., `?src=bni`, `?src=workshop`, `?src=ig`), persist it through the session, store it on the lead record. Default to `direct` if absent.

## Supabase Schema

Table: `audit_leads`

| Column | Type | Notes |
|--------|------|-------|
| id | uuid, pk, default gen | |
| created_at | timestamptz, default now() | |
| first_name | text | |
| last_name | text | |
| email | text | |
| phone | text | digits only |
| business_name | text | |
| industry | text | Q1 answer |
| q2_answer / q2_score | text / int | repeat pattern for q3, q4, q5 |
| q6_priority | text | |
| q7_timeline | text | |
| total_score | int | 0 to 12 |
| display_score | int | 0 to 100 |
| tier | text | Untapped / In Motion / At the Edge |
| source | text | from ?src param |

Use a Supabase service-role key on the server side only (Next.js route handler / server action). Never expose service keys client-side. Inserts happen through a server endpoint, not directly from the browser.

## Emails (Resend)

**1. Internal notification to andres@mycreativestrategist.com**
Subject: `New AI Audit Lead: {first_name} {last_name} ({business_name}) | {tier} {display_score}/100 | {q7_timeline}`
Body: clean HTML table with every field and every answer, plus the source. This email is call-prep intel; make it scannable in 10 seconds.

**2. Results email to the lead**
Subject: `{first_name}, your AI Readiness Score: {display_score}/100`
Body: branded HTML (navy header with logo, orange accents), their tier headline and body copy, their opportunity cards as a simple list, and one orange button: "Book Your Free Audit Call" linking to the Calendly URL. Sign off as Andres Diaz, The Creative Strategist. Footer with website and a plain-text unsubscribe note.

Both emails: Quicksand/DM Sans where supported with system-font fallbacks, no em dashes, mobile-friendly single-column layout.

## Build Notes

- All quiz state client-side (React state or a small store); only the final submission touches the server.
- Results page should be reachable only after submission in normal flow, but does not need hard auth; a session/state guard is enough. If someone lands on /results cold, redirect to the welcome screen.
- Lighthouse mobile performance target: 90+. No heavy libraries for the gauge; build it with SVG + CSS/Framer Motion.
- Animations: tasteful and fast (200 to 350ms). The gauge animation on the results page is the one place to be a little dramatic (~1.2s ease-out).
- Environment variables: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `NOTIFY_EMAIL`, `CALENDLY_URL`. Include a `.env.example`.
- Include a README with setup steps: Supabase table SQL, Resend domain verification note, Vercel deploy, and how to change quiz questions/copy in one config file.
- Structure all quiz questions, answers, scores, tier copy, callout bank, and industry lines in a single `content.ts` (or similar) config file so copy edits never require touching component code.

## Quality Checklist (verify before finishing)

- [ ] No em dashes anywhere: UI, emails, config, README
- [ ] Quicksand headings, DM Sans body, brand hex values exact
- [ ] One question per screen, auto-advance on tap, progress bar accurate
- [ ] All five lead fields required, phone trust line present, consent line present
- [ ] Scoring math verified: each tier reachable, display score correct at boundaries (4/12 = 33 = Untapped, 5/12 = 42 = In Motion, 9/12 = 75 = At the Edge)
- [ ] Callout selection logic verified against at least 3 sample answer sets
- [ ] Supabase insert works; lead row contains all answers, score, tier, source
- [ ] Both emails send and render correctly on mobile
- [ ] Calendly embed loads with name/email prefilled
- [ ] ?src= parameter persists to the database record
- [ ] Cold visit to /results redirects to welcome
- [ ] Excellent at 375px width; gauge animation smooth on mobile
