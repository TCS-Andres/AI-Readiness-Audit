-- AI Readiness Audit: lead storage
-- Run this in the Supabase SQL Editor (Database -> SQL Editor -> New query).

create table if not exists public.audit_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text not null, -- digits only
  business_name text not null,
  industry text not null, -- Q1 answer
  q2_answer text not null,
  q2_score int not null,
  q3_answer text not null,
  q3_score int not null,
  q4_answer text not null,
  q4_score int not null,
  q5_answer text not null,
  q5_score int not null,
  q6_priority text not null,
  q7_timeline text not null,
  total_score int not null, -- 0 to 12
  display_score int not null, -- 0 to 100
  tier text not null, -- Untapped / In Motion / At the Edge
  source text not null default 'direct' -- from ?src= param
);

-- Lock the table down. With RLS on and no policies, only the service role
-- key (used by the server route) can read or write rows.
alter table public.audit_leads enable row level security;

create index if not exists audit_leads_created_at_idx on public.audit_leads (created_at desc);
create index if not exists audit_leads_email_idx on public.audit_leads (email);
