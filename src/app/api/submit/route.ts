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
    first_name: lead.firstName,
    last_name: lead.lastName,
    email: lead.email,
    phone: lead.phone,
    business_name: lead.businessName,
    industry: answers.q1,
    q2_answer: answers.q2,
    q2_score: result.scores.q2,
    q3_answer: answers.q3,
    q3_score: result.scores.q3,
    q4_answer: answers.q4,
    q4_score: result.scores.q4,
    q5_answer: answers.q5,
    q5_score: result.scores.q5,
    q6_priority: answers.q6,
    q7_timeline: answers.q7,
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
      sendEmail({ to: lead.email, ...leadEmail }),
    ]);
  });

  return NextResponse.json({ ok: true, stored });
}
