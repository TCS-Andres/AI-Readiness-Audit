import { site } from "./content";
import type { AuditResult, SubmitPayload } from "./types";

/**
 * Both emails are built as email-safe HTML: table layout, inline styles,
 * single column, max width 600px. Quicksand and DM Sans are declared with
 * system-font fallbacks since most clients do not load custom fonts.
 */

const FONT_STACK =
  "'Quicksand','DM Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif";

const NAVY = "#1C192A";
const ORANGE = "#F28D3D";
const INK_MUTED = "#5F5675";

function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatPhone(digits: string): string {
  if (digits.length === 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return digits;
}

interface EmailOptions {
  baseUrl: string;
  calendlyUrl: string;
}

export function buildInternalEmail(
  payload: SubmitPayload,
  result: AuditResult,
  opts: EmailOptions
): { subject: string; html: string } {
  const { lead, answers, source } = payload;
  const fullName = `${lead.firstName} ${lead.lastName}`;

  const subject = `New AI Audit Lead: ${fullName} (${lead.businessName}) | ${result.tier.label} ${result.displayScore}/100 | ${answers.q7}`;

  const row = (label: string, value: string, valueHtml?: string) => `
    <tr>
      <td style="padding:8px 12px;border-bottom:1px solid #ECEAF2;font-family:${FONT_STACK};font-size:13px;color:${INK_MUTED};white-space:nowrap;vertical-align:top;">${esc(label)}</td>
      <td style="padding:8px 12px;border-bottom:1px solid #ECEAF2;font-family:${FONT_STACK};font-size:14px;color:${NAVY};font-weight:500;">${valueHtml ?? esc(value)}</td>
    </tr>`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background-color:#F5F3EE;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F5F3EE;padding:16px 0;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background-color:#FFFFFF;border-radius:12px;overflow:hidden;">
        <tr>
          <td style="background-color:${NAVY};padding:20px 24px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
              <td style="font-family:${FONT_STACK};color:#FFFFFF;font-size:16px;font-weight:700;">New AI Audit Lead</td>
              <td align="right" style="font-family:${FONT_STACK};color:${ORANGE};font-size:24px;font-weight:700;">${result.displayScore}/100</td>
            </tr></table>
          </td>
        </tr>
        <tr>
          <td style="padding:20px 24px 8px;">
            <p style="margin:0 0 4px;font-family:${FONT_STACK};font-size:20px;font-weight:700;color:${NAVY};">${esc(fullName)}</p>
            <p style="margin:0 0 12px;font-family:${FONT_STACK};font-size:14px;color:${INK_MUTED};">${esc(lead.businessName)}</p>
            <table role="presentation" cellpadding="0" cellspacing="0"><tr>
              <td style="background-color:${ORANGE};border-radius:999px;padding:4px 12px;font-family:${FONT_STACK};font-size:12px;font-weight:700;color:#FFFFFF;">${esc(result.tier.label)}</td>
              <td style="width:8px;"></td>
              <td style="background-color:#ECEAF2;border-radius:999px;padding:4px 12px;font-family:${FONT_STACK};font-size:12px;font-weight:700;color:${NAVY};">Timeline: ${esc(answers.q7)}</td>
            </tr></table>
          </td>
        </tr>
        <tr>
          <td style="padding:16px 12px 24px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              ${row("Email", lead.email, `<a href="mailto:${esc(lead.email)}" style="color:${ORANGE};text-decoration:none;">${esc(lead.email)}</a>`)}
              ${row("Phone", lead.phone, `<a href="tel:${esc(lead.phone)}" style="color:${ORANGE};text-decoration:none;">${esc(formatPhone(lead.phone))}</a>`)}
              ${row("Industry", answers.q1)}
              ${row("Score", `${result.displayScore}/100 (${result.totalScore}/12 points), ${result.tier.label}`)}
              ${row("AI usage today", `${answers.q2} (${result.scores.q2}/3)`)}
              ${row("After-hours leads", `${answers.q3} (${result.scores.q3}/3)`)}
              ${row("Repetitive tasks", `${answers.q4} (${result.scores.q4}/3)`)}
              ${row("Content consistency", `${answers.q5} (${result.scores.q5}/3)`)}
              ${row("Priority (Q6)", answers.q6)}
              ${row("Timeline (Q7)", answers.q7)}
              ${row("Source", source)}
            </table>
          </td>
        </tr>
      </table>
      <p style="margin:12px 0 0;font-family:${FONT_STACK};font-size:11px;color:${INK_MUTED};">AI Readiness Audit, ${esc(site.displayUrl)}</p>
    </td></tr>
  </table>
</body>
</html>`;

  return { subject, html };
}

export function buildLeadEmail(
  payload: SubmitPayload,
  result: AuditResult,
  opts: EmailOptions
): { subject: string; html: string } {
  const { lead } = payload;
  const subject = `${lead.firstName}, your AI Readiness Score: ${result.displayScore}/100`;

  const calloutItems = result.callouts
    .map(
      (callout) => `
      <tr><td style="padding:0 0 16px;">
        <p style="margin:0 0 4px;font-family:${FONT_STACK};font-size:16px;font-weight:700;color:${NAVY};">${esc(callout.title)}</p>
        <p style="margin:0;font-family:${FONT_STACK};font-size:14px;line-height:1.6;color:#48484A;">${esc(callout.body)}</p>
      </td></tr>`
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background-color:#F5F3EE;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F5F3EE;padding:16px 0;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background-color:#FFFFFF;border-radius:12px;overflow:hidden;">
        <tr>
          <td align="center" style="background-color:${NAVY};padding:28px 24px;">
            <img src="${opts.baseUrl}/logo-email.png" alt="The Creative Strategist" width="190" style="display:block;width:190px;max-width:60%;height:auto;border:0;">
          </td>
        </tr>
        <tr>
          <td align="center" style="padding:32px 24px 8px;">
            <p style="margin:0 0 4px;font-family:${FONT_STACK};font-size:14px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:${INK_MUTED};">Your AI Readiness Score</p>
            <p style="margin:0;font-family:${FONT_STACK};font-size:56px;font-weight:700;color:${ORANGE};line-height:1;">${result.displayScore}<span style="font-size:24px;color:${INK_MUTED};">/100</span></p>
            <p style="margin:8px 0 0;font-family:${FONT_STACK};font-size:16px;font-weight:700;color:${NAVY};">${esc(result.tier.label)}</p>
          </td>
        </tr>
        <tr>
          <td style="padding:24px 24px 0;">
            <p style="margin:0 0 12px;font-family:${FONT_STACK};font-size:18px;font-weight:700;line-height:1.4;color:${NAVY};">Hi ${esc(lead.firstName)}, ${esc(result.tier.headline(result.displayScore))}</p>
            <p style="margin:0 0 16px;font-family:${FONT_STACK};font-size:14px;line-height:1.7;color:#48484A;">${esc(result.tier.body)}</p>
            <p style="margin:0 0 24px;font-family:${FONT_STACK};font-size:14px;line-height:1.7;color:#48484A;font-style:italic;">${esc(result.industryLine)}</p>
          </td>
        </tr>
        <tr>
          <td style="padding:0 24px;">
            <p style="margin:0 0 16px;font-family:${FONT_STACK};font-size:18px;font-weight:700;color:${NAVY};border-top:2px solid #ECEAF2;padding-top:24px;">Your Biggest Opportunities</p>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${calloutItems}</table>
          </td>
        </tr>
        <tr>
          <td align="center" style="padding:8px 24px 32px;">
            <a href="${esc(opts.calendlyUrl)}" style="display:inline-block;background-color:${ORANGE};color:#FFFFFF;font-family:${FONT_STACK};font-size:16px;font-weight:700;text-decoration:none;padding:14px 32px;border-radius:999px;">Book Your Free Audit Call</a>
            <p style="margin:12px 0 0;font-family:${FONT_STACK};font-size:12px;color:${INK_MUTED};">20 minutes, free, and specific to your business.</p>
          </td>
        </tr>
        <tr>
          <td style="padding:24px;background-color:#FAFAF7;border-top:1px solid #ECEAF2;">
            <p style="margin:0 0 4px;font-family:${FONT_STACK};font-size:14px;font-weight:700;color:${NAVY};">Andres Diaz</p>
            <p style="margin:0 0 12px;font-family:${FONT_STACK};font-size:13px;color:#48484A;">The Creative Strategist</p>
            <p style="margin:0;font-family:${FONT_STACK};font-size:12px;color:${INK_MUTED};">
              <a href="${site.url}" style="color:${ORANGE};text-decoration:none;">${esc(site.displayUrl)}</a>
            </p>
            <p style="margin:12px 0 0;font-family:${FONT_STACK};font-size:11px;line-height:1.6;color:#8E8E93;">You are receiving this email because you completed the AI Readiness Audit and asked for your results. If you would rather not hear from us, reply with the word unsubscribe and we will take you off the list.</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  return { subject, html };
}
