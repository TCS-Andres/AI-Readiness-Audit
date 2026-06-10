/**
 * Minimal Resend client over the REST API. Failures are logged, never thrown:
 * email sends must never block or break the results flow.
 */
export async function sendEmail(opts: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM || "The Creative Strategist <onboarding@resend.dev>";

  if (!apiKey) {
    console.warn(`[audit] RESEND_API_KEY not set, skipped email: ${opts.subject}`);
    return false;
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [opts.to],
        subject: opts.subject,
        html: opts.html,
        ...(opts.replyTo ? { reply_to: opts.replyTo } : {}),
      }),
    });
    if (!res.ok) {
      console.error(`[audit] Resend error ${res.status} for "${opts.subject}": ${await res.text()}`);
      return false;
    }
    return true;
  } catch (error) {
    console.error(`[audit] Resend request failed for "${opts.subject}":`, error);
    return false;
  }
}
