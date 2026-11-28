import { NextResponse, after } from "next/server";
import { site } from "@/lib/content";
import { buildInternalEmail, buildLeadEmail } from "@/lib/emails";
import { sendEmail } from "@/lib/resend";
import { computeResult, isValidAnswerSet } from "@/lib/scoring";
import { sanitizeSource } from "@/lib/session";
import { getSupabaseAdmin } from "@/lib/supabase";
import type { LeadFields, SubmitPayload } from "@/lib/types";

export const runtime = "nodejs";

const MAX_FIELD_LENGTH = 200;

function cleanField(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim().slice(0, MAX_FIELD_LENGTH);
  return trimmed.length > 0 ? trimmed : null;
}

function parseLead(input: unknown): LeadFields | null {
  if (!input || typeof input !== "object") return null;
  const raw = input as Record<string, unknown>;
  const firstName = cleanField(raw.firstName);
  const lastName = cleanField(raw.lastName);
  const email = cleanField(raw.email);
  const businessName = cleanField(raw.businessName);
  const phoneDigits = typeof raw.phone === "string" ? raw.phone.replace(/\D/g, "").slice(0, 15) : "";
  if (!firstName || !lastName || !email || !businessName || phoneDigits.length < 10) return null;
  if (!/^\S+@\S+\.\S+$/.test(email)) return null;
  return { firstName, lastName, email, phone: phoneDigits, businessName };
}

async function insertLead(record: Record<string, unknown>): Promise<boolean> {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    console.warn("[audit] Supabase env vars not set, lead was not stored");
    return false;
  }
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    const { error } = await supabase.from("audit_leads").insert(record);
    if (!error) return true;
    console.error(`[audit] Supabase insert failed (attempt ${attempt}): ${error.message}`);
    if (attempt === 1) await new Promise((resolve) => setTimeout(resolve, 400));
  }
  return false;
}

export async function POST(request: Request) {
  let body: Partial<SubmitPayload>;
  try {
    body = (await request.json()) as Partial<SubmitPayload>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const lead = parseLead(body.lead);
  const answers = body.answers;
  if (!lead || !answers || !isValidAnswerSet(answers)) {
    return NextResponse.json({ ok: false, error: "Invalid submission" }, { status: 400 });
  }

  const source = sanitizeSource(typeof body.source === "string" ? body.source : null);
  const payload: SubmitPayload = { answers, lead, source };
  const result = computeResult(answers);

  const record = {
    quiz_version: 2,
    first_name: lead.firstName,
    last_name: lead.lastName,
    email: lead.email,
    phone: lead.phone,
    business_name: lead.businessName,
    industry: answers.industry,
    niche: result.niche,
    priority: answers.priority.join(" | "),
    pain_count: result.qualification.painCount,
    volume: answers.volume,
    ticket: answers.ticket,
    team_size: answers.teamSize,
    role: answers.role,
    revenue: answers.revenue,
    timeline: answers.timeline,
    owner_score: result.scores.owner,
    offer_score: result.scores.offer,
    customer_score: result.scores.customer,
    marketing_score: result.scores.marketing,
    leads_score: result.scores.leads,
    sales_score: result.scores.sales,
    delivery_score: result.scores.delivery,
    retention_score: result.scores.retention,
    answers,
    bottleneck: result.bottleneck,
    stated_priority: result.statedPriorities.join(","),
    insight: result.insight.kind,
    route: result.route,
    lead_grade: result.qualification.grade,
    lead_score: result.qualification.score,
    volume_band: result.qualification.volumeBand,
    ticket_band: result.qualification.ticketBand,
    est_monthly_value: result.qualification.estMonthlyValue,
    total_score: result.totalScore,
    display_score: result.displayScore,
    tier: result.tier.label,
    source,
  };

  const stored = await insertLead(record);

  // Emails go out after the response so they never delay the results page.
  const baseUrl = new URL(request.url).origin;
  const notifyEmail = process.env.NOTIFY_EMAIL || site.email;
  const emailOpts = { baseUrl, calendlyUrl: site.calendlyUrl };

  after(async () => {
    const internal = buildInternalEmail(payload, result, emailOpts);
    const leadEmail = buildLeadEmail(payload, result, emailOpts);
    await Promise.allSettled([
      sendEmail({ to: notifyEmail, replyTo: lead.email, ...internal }),
      sendEmail({ to: lead.email, replyTo: site.email, ...leadEmail }),
    ]);
  });

  return NextResponse.json({ ok: true, stored });
}
