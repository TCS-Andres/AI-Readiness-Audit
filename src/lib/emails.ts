import { resultsPage, site, statusCopy, systemOrder, systems } from "./content";
import { formatMoney, leakExampleText } from "./format";
import { systemContent } from "./quiz";
import { withBase } from "./base-path";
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

  const bottleneckName = systems[result.bottleneck].name;
  const q = result.qualification;
  const subject = `[${q.grade}] New Audit Lead: ${fullName} (${lead.businessName}) | ${answers.industry} | Bottleneck: ${bottleneckName} | ${answers.revenue} | ${answers.timeline}`;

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
              <td style="font-family:${FONT_STACK};color:#FFFFFF;font-size:16px;font-weight:700;">New Audit Lead</td>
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
              <td style="background-color:#ECEAF2;border-radius:999px;padding:4px 12px;font-family:${FONT_STACK};font-size:12px;font-weight:700;color:${NAVY};">Timeline: ${esc(answers.timeline)}</td>
            </tr></table>
          </td>
        </tr>
        <tr>
          <td style="padding:16px 12px 24px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              ${row("Email", lead.email, `<a href="mailto:${esc(lead.email)}" style="color:${ORANGE};text-decoration:none;">${esc(lead.email)}</a>`)}
              ${row("Phone", lead.phone, `<a href="tel:${esc(lead.phone)}" style="color:${ORANGE};text-decoration:none;">${esc(formatPhone(lead.phone))}</a>`)}
              ${row("Lead grade", `${q.grade} (${q.score}/12: fit ${q.parts.fit}/3, authority ${q.parts.authority}/2, need ${q.parts.need}/3, urgency ${q.parts.urgency}/2, size ${q.parts.size}/2)`)}
              ${row("Role", answers.role)}
              ${row("Industry", answers.industry)}
              ${row("Revenue", `${answers.revenue} (${result.route === "call" ? "call route" : "starter route"})`)}
              ${row("Team size", answers.teamSize)}
              ${row("Monthly volume", answers.volume)}
              ${row("Average value", answers.ticket)}
              ${row("Rough monthly value", q.estMonthlyValue === null ? "Unknown" : `About ${formatMoney(q.estMonthlyValue)} (volume × average value, from range midpoints)`)}
              ${row("Score", `${result.displayScore}/100 (${result.totalScore}/24 points), ${result.tier.label}`)}
              ${row("Bottleneck", bottleneckName)}
              ${row("Problems they picked", `${answers.priority.join(", ")} (${result.qualification.painCount} ${result.qualification.painCount === 1 ? "system" : "systems"})`)}
              ${row("Priority vs. answers", result.insight.kind)}
              ${systemOrder
                .map((key) =>
                  row(
                    systems[key].name,
                    `${answers[key]} (${result.scores[key]}/3, ${statusCopy[result.statuses[key]].label})`
                  )
                )
                .join("")}
              ${row("Timeline", answers.timeline)}
              ${row("Source", source)}
            </table>
          </td>
        </tr>
      </table>
      <p style="margin:12px 0 0;font-family:${FONT_STACK};font-size:11px;color:${INK_MUTED};">8-System Audit, ${esc(site.displayUrl)}</p>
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
  const bottleneck = { ...systems[result.bottleneck], ...systemContent(result.niche, result.bottleneck) };
  const subject = `${lead.firstName}, your 8-system results: ${bottleneck.name} is your bottleneck`;

  const STATUS_COLORS: Record<string, string> = {
    running: "#2B69D8",
    "by-hand": "#4A4658",
    leaking: ORANGE,
  };

  const stepItems = bottleneck.firstSteps
    .map(
      (step, index) => `
      <tr><td style="padding:0 0 8px;font-family:${FONT_STACK};font-size:14px;line-height:1.6;color:#48484A;"><strong style="color:${ORANGE};">${index + 1}.</strong> ${esc(step)}</td></tr>`
    )
    .join("");

  const systemRows = systemOrder
    .map((key) => {
      const status = result.statuses[key];
      return `
      <tr>
        <td style="padding:8px 0;border-bottom:1px solid #ECEAF2;font-family:${FONT_STACK};font-size:14px;color:${NAVY};font-weight:${key === result.bottleneck ? 700 : 500};">${esc(systems[key].name)}</td>
        <td align="right" style="padding:8px 0;border-bottom:1px solid #ECEAF2;font-family:${FONT_STACK};font-size:13px;font-weight:700;color:${STATUS_COLORS[status]};white-space:nowrap;">${esc(statusCopy[status].label)}</td>
      </tr>`;
    })
    .join("");

  const bookButton = `<a href="${esc(opts.calendlyUrl)}" style="display:inline-block;background-color:${ORANGE};color:#1C192A;font-family:${FONT_STACK};font-size:16px;font-weight:700;text-decoration:none;padding:14px 32px;border-radius:999px;">${esc(result.route === "call" ? resultsPage.callRoute.emailButton : resultsPage.book.button)}</a>
            <p style="margin:12px 0 0;font-family:${FONT_STACK};font-size:12px;color:${INK_MUTED};">${esc(resultsPage.callRoute.emailNote)}</p>`;
  const ctaBlock =
    result.route === "call"
      ? bookButton
      : `<p style="margin:0 0 16px;font-family:${FONT_STACK};font-size:14px;line-height:1.7;color:#48484A;text-align:left;">${esc(resultsPage.starterRoute.subhead)}</p>
            ${
              site.starterUrl
                ? `<p style="margin:0 0 16px;"><a href="${esc(site.starterUrl)}" style="color:${NAVY};font-family:${FONT_STACK};font-size:14px;font-weight:700;">${esc(resultsPage.starterRoute.resourceButton)}</a></p>`
                : ""
            }
            ${bookButton}`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background-color:#F5F3EE;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F5F3EE;padding:16px 0;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background-color:#FFFFFF;border-radius:12px;overflow:hidden;">
        <tr>
          <td align="center" style="background-color:${NAVY};padding:28px 24px;">
            <img src="${opts.baseUrl}${withBase("/logo-email.png")}" alt="The Creative Strategist" width="190" style="display:block;width:190px;max-width:60%;height:auto;border:0;">
          </td>
        </tr>
        <tr>
          <td align="center" style="padding:32px 24px 8px;">
            <p style="margin:0 0 4px;font-family:${FONT_STACK};font-size:14px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:${INK_MUTED};">Your 8-System Score</p>
            <p style="margin:0;font-family:${FONT_STACK};font-size:56px;font-weight:700;color:${ORANGE};line-height:1;">${result.displayScore}<span style="font-size:24px;color:${INK_MUTED};">/100</span></p>
            <p style="margin:8px 0 0;font-family:${FONT_STACK};font-size:16px;font-weight:700;color:${NAVY};">${esc(result.tier.label)}</p>
          </td>
        </tr>
        <tr>
          <td style="padding:24px 24px 0;">
            <p style="margin:0 0 12px;font-family:${FONT_STACK};font-size:18px;font-weight:700;line-height:1.4;color:${NAVY};">Hi ${esc(lead.firstName)}, ${esc(result.tier.headline)}</p>
            <p style="margin:0 0 16px;font-family:${FONT_STACK};font-size:14px;line-height:1.7;color:#48484A;">${esc(result.tier.body)}</p>
            <p style="margin:0 0 24px;font-family:${FONT_STACK};font-size:14px;line-height:1.7;color:#48484A;font-style:italic;">${esc(result.industryLine)}</p>
          </td>
        </tr>
        <tr>
          <td style="padding:0 24px;">
            <p style="margin:0 0 4px;font-family:${FONT_STACK};font-size:13px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:${INK_MUTED};border-top:2px solid #ECEAF2;padding-top:24px;">${esc(result.statuses[result.bottleneck] === "running" ? resultsPage.bottleneckTagAllRunning : resultsPage.bottleneckTag)}</p>
            <p style="margin:0 0 8px;font-family:${FONT_STACK};font-size:20px;font-weight:700;color:${NAVY};">${esc(bottleneck.name)}</p>
            <p style="margin:0 0 16px;font-family:${FONT_STACK};font-size:14px;line-height:1.7;color:#48484A;"><strong style="color:${NAVY};">${esc(bottleneck.hook)}</strong> ${esc(bottleneck.bottleneckBody)}</p>
            <p style="margin:0 0 4px;font-family:${FONT_STACK};font-size:14px;font-weight:700;color:${NAVY};">${esc(resultsPage.leakLabel)}</p>
            <p style="margin:0 0 16px;font-family:${FONT_STACK};font-size:14px;line-height:1.7;color:#48484A;">${esc(bottleneck.leak.formula)}. ${esc(resultsPage.leakExampleTag)}: ${esc(leakExampleText(bottleneck.leak))}.${bottleneck.leak.note ? ` ${esc(bottleneck.leak.note)}` : ""}</p>
            <p style="margin:0 0 8px;font-family:${FONT_STACK};font-size:14px;font-weight:700;color:${NAVY};">${esc(resultsPage.stepsLabel)}</p>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${stepItems}</table>
            <p style="margin:16px 0 4px;font-family:${FONT_STACK};font-size:14px;font-weight:700;color:${NAVY};">${esc(result.insight.title)}</p>
            <p style="margin:0 0 24px;font-family:${FONT_STACK};font-size:14px;line-height:1.7;color:#48484A;">${esc(result.insight.body)}</p>
          </td>
        </tr>
        <tr>
          <td style="padding:0 24px 16px;">
            <p style="margin:0 0 8px;font-family:${FONT_STACK};font-size:18px;font-weight:700;color:${NAVY};border-top:2px solid #ECEAF2;padding-top:24px;">${esc(resultsPage.systemsHeading)}</p>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${systemRows}</table>
          </td>
        </tr>
        <tr>
          <td align="center" style="padding:16px 24px 32px;">
            ${ctaBlock}
          </td>
        </tr>
        <tr>
          <td style="padding:24px;background-color:#FAFAF7;border-top:1px solid #ECEAF2;">
            <p style="margin:0 0 4px;font-family:${FONT_STACK};font-size:14px;font-weight:700;color:${NAVY};">Andres Diaz</p>
            <p style="margin:0 0 12px;font-family:${FONT_STACK};font-size:13px;color:#48484A;">The Creative Strategist</p>
            <p style="margin:0;font-family:${FONT_STACK};font-size:12px;color:${INK_MUTED};">
              <a href="${site.url}" style="color:${ORANGE};text-decoration:none;">${esc(site.displayUrl)}</a>
            </p>
            <p style="margin:12px 0 0;font-family:${FONT_STACK};font-size:11px;line-height:1.6;color:#8E8E93;">You are receiving this email because you completed the 8-System Audit and asked for your results. If you would rather not hear from us, reply with the word unsubscribe and we will take you off the list.</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  return { subject, html };
}
