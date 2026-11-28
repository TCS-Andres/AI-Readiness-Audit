-- 8-System Audit: lead storage (quiz version 2)
-- Lives in the TCS-HQ Supabase project (ref hgtqzgwpepuczezmciel), applied Nov 28 2026.
-- Run this in the Supabase SQL Editor (Database -> SQL Editor -> New query),
-- or: supabase db query --linked --project-ref <ref> -f supabase/schema.sql
--
-- If an older version 1 table already exists (the 7-question AI Readiness quiz),
-- keep it and rename it first, then run the rest of this file:
--   alter table public.audit_leads rename to audit_leads_v1;

create table if not exists public.audit_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  quiz_version int not null default 2,

  -- Lead
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text not null, -- digits only
  business_name text not null,

  -- Context answers (exact labels, worded per niche)
  industry text not null,
  niche text not null, -- general / trades / construction / professional / wellness / hospitality / retail / realestate
  priority text not null, -- every problem they picked, joined with " | "
  pain_count int not null, -- how many systems those problems point at (scope signal)
  volume text not null, -- monthly calls, inquiries, orders or leads
  ticket text not null, -- average job, engagement, order, check or commission
  team_size text not null,
  role text not null,
  revenue text not null, -- annual revenue band (GCI for real estate), drives routing
  timeline text not null,

  -- One score per system, 0 to 3
  owner_score int not null,
  offer_score int not null,
  customer_score int not null,
  marketing_score int not null,
  leads_score int not null,
  sales_score int not null,
  delivery_score int not null,
  retention_score int not null,

  -- Every answer label, keyed by question id
  answers jsonb not null,

  -- Results
  bottleneck text not null, -- system key, e.g. leads
  stated_priority text, -- system keys from the picked problems, comma separated, empty when unsure
  insight text not null, -- match / mismatch / unsure
  route text not null, -- call / starter

  -- Qualification (internal only, never shown to the lead)
  lead_grade text not null, -- A / B / C
  lead_score int not null, -- 0 to 12: fit 3, authority 2, need 3, urgency 2, size 2
  volume_band int, -- 0 to 3, null when "Not sure"
  ticket_band int, -- 0 to 3, null when "Not sure"
  est_monthly_value int, -- rough volume x average value, null when either is unknown

  total_score int not null, -- 0 to 24
  display_score int not null, -- 0 to 100
  tier text not null, -- Running on You / Halfway Built / Running on Systems
  source text not null default 'direct' -- from ?src= param
);

-- Keep stray or abusive inserts small.
alter table public.audit_leads
  add constraint audit_leads_field_lengths check (
    char_length(first_name) <= 200 and char_length(last_name) <= 200
    and char_length(email) <= 200 and char_length(phone) <= 15
    and char_length(business_name) <= 200 and char_length(source) <= 40
    and pg_column_size(answers) <= 8192
  );

-- Lock the table down. The audit app uses the anon key and may only INSERT:
-- it cannot read, change or delete leads, and it cannot touch any other table.
-- Reading leads happens with the service role (HQ server, Supabase dashboard).
alter table public.audit_leads enable row level security;
revoke all on public.audit_leads from anon, authenticated;
grant insert on public.audit_leads to anon;
create policy "audit app inserts leads" on public.audit_leads
  for insert to anon with check (true);

create index if not exists audit_leads_created_at_idx on public.audit_leads (created_at desc);
create index if not exists audit_leads_email_idx on public.audit_leads (email);
create index if not exists audit_leads_bottleneck_idx on public.audit_leads (bottleneck);
create index if not exists audit_leads_grade_idx on public.audit_leads (lead_grade, created_at desc);
