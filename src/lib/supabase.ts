import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase client for writing leads.
 *
 * Leads live in the TCS-HQ project. The audit uses that project's anon key,
 * which row level security limits to INSERT on public.audit_leads, so this app
 * can add leads but cannot read them or touch anything else in HQ.
 * SUPABASE_SERVICE_ROLE_KEY still works as a fallback for a dedicated project.
 *
 * Returns null when env vars are missing so local dev works without Supabase.
 */
export function getSupabaseAdmin(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
