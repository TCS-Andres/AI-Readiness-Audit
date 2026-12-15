import { personal, resultsPage, site, statusCopy, systemOrder, systems, tierOrder, tiers } from "./content";
import { formatMoney } from "./format";
import { systemContent } from "./quiz";
import { withBase } from "./base-path";
import type { AuditResult, SubmitPayload, SystemStatus } from "./types";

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
              ${row("Problems they picked", `${answers.priority.join(", ")} (${result.qualification.painCount} ${result.qualification.painCount === 1 ? "problem" : "problems"})`)}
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

/** Solid status badges, same colors as the site. Text color keeps them readable. */
const STATUS_SOLID: Record<SystemStatus, { bg: string; fg: string }> = {
  running: { bg: "#2B69D8", fg: "#FFFFFF" },
  "by-hand": { bg: "#FCDF09", fg: "#1C192A" },
  leaking: { bg: "#F28D3D", fg: "#1C192A" },
};

const PAPER = "#F4F3EF";
const LINE = "#E4E2EA";
const BODY = "#4A4658";
const CARD = `background-color:#FFFFFF;border:1px solid ${LINE};border-radius:18px;`;

function pill(text: string, bg: string, fg: string, size = 12): string {
  return `<span style="display:inline-block;background-color:${bg};color:${fg};border-radius:999px;padding:4px 10px;font-family:${FONT_STACK};font-size:${size}px;font-weight:700;white-space:nowrap;">${esc(text)}</span>`;
}

export function buildLeadEmail(
  payload: SubmitPayload,
  result: AuditResult,
  opts: EmailOptions
): { subject: string; html: string } {
  const { lead } = payload;
  const bottleneck = { ...systems[result.bottleneck], ...systemContent(result.niche, result.bottleneck) };
  const subject = `${lead.firstName}, your 8-system results: ${bottleneck.name} is your bottleneck`;
  const asset = (path: string) => `${opts.baseUrl}${withBase(path)}`;
  const p = (text: string, style: string) =>
    `<p style="margin:0;font-family:${FONT_STACK};${style}">${text}</p>`;

  // Level bar: three segments, current one lit.
  const currentLevel = tierOrder.indexOf(result.tier.key);
  const levelBar = `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:20px;"><tr>
      ${tierOrder
        .map((key, index) => {
          const bg = index === currentLevel ? ORANGE : index < currentLevel ? "#8A5A34" : "#3A3650";
          const color = index === currentLevel ? "#FFFFFF" : "#9A95A8";
          const weight = index === currentLevel ? 700 : 500;
          return `<td width="33%" valign="top" style="padding:0 2px;">
            <div style="height:8px;line-height:8px;font-size:0;background-color:${bg};border-radius:8px;">&nbsp;</div>
            <p style="margin:6px 0 0;text-align:center;font-family:${FONT_STACK};font-size:11px;line-height:1.3;font-weight:${weight};color:${color};">${esc(tiers[key].label)}</p>
          </td>`;
        })
        .join("")}
    </tr></table>`;

  // The leak as number chips, like the site's equation card.
  const chips = bottleneck.leak.terms
    .map(
      (term) =>
        `${term.op ? `<span style="font-family:${FONT_STACK};font-size:18px;font-weight:700;color:#7F7A8E;padding:0 4px;">${esc(term.op)}</span>` : ""}<span style="display:inline-block;background-color:#2B2738;border-radius:10px;padding:8px 12px;margin:4px 2px;text-align:center;"><span style="display:block;font-family:${FONT_STACK};font-size:18px;font-weight:700;color:#FFFFFF;line-height:1.1;">${esc(term.value)}</span><span style="display:block;font-family:${FONT_STACK};font-size:11px;color:#A8A3B5;line-height:1.3;">${esc(term.label)}</span></span>`
    )
    .join("");

  const steps = bottleneck.firstSteps
    .map(
      (step, index) => `
      <tr>
        <td width="34" valign="top" style="padding:0 0 12px;"><div style="width:24px;height:24px;border-radius:8px;background-color:${ORANGE};color:${NAVY};font-family:${FONT_STACK};font-size:13px;font-weight:700;line-height:24px;text-align:center;">${index + 1}</div></td>
        <td valign="top" style="padding:2px 0 12px;font-family:${FONT_STACK};font-size:15px;line-height:1.5;color:${NAVY};">${esc(step)}</td>
      </tr>`
    )
    .join("");

  const systemRows = systemOrder
    .map((key) => {
      const status = result.statuses[key];
      const solid = STATUS_SOLID[status];
      const isBottleneck = key === result.bottleneck;
      return `
      <tr>
        <td style="padding:11px 0;border-bottom:1px solid ${LINE};font-family:${FONT_STACK};font-size:15px;color:${NAVY};font-weight:${isBottleneck ? 700 : 500};">${esc(systems[key].name)}${isBottleneck ? ` <span style="white-space:nowrap;background-color:#FDE9D6;color:#9A4E12;border-radius:999px;padding:2px 8px;font-size:11px;font-weight:700;">Bottleneck</span>` : ""}</td>
        <td align="right" style="padding:11px 0;border-bottom:1px solid ${LINE};white-space:nowrap;">${pill(statusCopy[status].label, solid.bg, solid.fg)}</td>
      </tr>`;
    })
    .join("");

  const bottleneckStatus = result.statuses[result.bottleneck];
  const bottleneckSolid = STATUS_SOLID[bottleneckStatus];
  const bottleneckTag =
    bottleneckStatus === "running" ? resultsPage.bottleneckTagAllRunning : resultsPage.bottleneckTag;

  const starterExtra =
    result.route === "starter"
      ? `${p(esc(resultsPage.starterRoute.subhead), `font-size:14px;line-height:1.6;color:${BODY};padding-bottom:12px;`)}${
          site.starterUrl
            ? p(`<a href="${esc(site.starterUrl)}" style="color:${NAVY};font-weight:700;">${esc(resultsPage.starterRoute.resourceButton)}</a>`, "font-size:14px;padding-bottom:16px;")
            : ""
        }`
      : "";

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"></head>
<body style="margin:0;padding:0;background-color:${PAPER};">
  <div style="display:none;max-height:0;overflow:hidden;">${esc(result.tier.headline)} Your bottleneck is ${esc(bottleneck.name)}.</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${PAPER};padding:20px 12px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;">

        <!-- Score card -->
        <tr><td style="background-color:${NAVY};border-radius:24px;padding:28px 26px 26px;text-align:center;">
          <img src="${asset("/logo-email.png")}" alt="The Creative Strategist" width="170" style="display:inline-block;width:170px;max-width:60%;height:auto;border:0;">
          ${p("Your 8-System Score", `margin-top:24px;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#A8A3B5;`)}
          ${p(`${result.displayScore}<span style="font-size:22px;font-weight:600;color:#8B8797;">/100</span>`, `margin-top:6px;font-size:60px;line-height:1;font-weight:700;color:#FFFFFF;`)}
          <div style="margin-top:14px;">${pill(result.tier.label, ORANGE, NAVY, 13)}</div>
          ${p(`Hi ${esc(lead.firstName)},`, `margin-top:20px;font-size:16px;line-height:1.4;font-weight:600;color:#C9C5D4;`)}
          ${p(esc(result.tier.headline), `margin-top:4px;font-size:22px;line-height:1.35;font-weight:700;color:#FFFFFF;`)}
          ${p(esc(result.tier.body), `margin-top:10px;font-size:15px;line-height:1.6;color:#C9C5D4;`)}
          ${levelBar}
          ${p(esc(result.industryLine), `margin-top:18px;font-size:14px;line-height:1.5;color:#C9C5D4;`)}
        </td></tr>
        <tr><td style="height:16px;line-height:16px;font-size:0;">&nbsp;</td></tr>

        <!-- Bottleneck -->
        <tr><td style="${CARD}border:2px solid #F6B27E;padding:26px;">
          ${p(esc(bottleneckTag), "font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#B4611C;")}
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:6px;"><tr>
            <td style="font-family:${FONT_STACK};font-size:24px;font-weight:700;line-height:1.2;color:${NAVY};">${esc(bottleneck.name)}</td>
            <td align="right" valign="middle" style="white-space:nowrap;">${pill(statusCopy[bottleneckStatus].label, bottleneckSolid.bg, bottleneckSolid.fg)}</td>
          </tr></table>
          ${p(esc(bottleneck.hook), `margin-top:14px;font-size:18px;line-height:1.4;font-weight:700;color:${NAVY};`)}
          ${p(esc(bottleneck.bottleneckBody), `margin-top:6px;font-size:15px;line-height:1.6;color:${BODY};`)}

          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:18px;"><tr><td style="background-color:${NAVY};border-radius:16px;padding:18px;">
            ${p(`${esc(resultsPage.leakLabel)} <span style="color:#8B8797;font-weight:500;text-transform:none;letter-spacing:0;">(${esc(resultsPage.leakExampleTag.toLowerCase())})</span>`, "font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#F28D3D;")}
            ${p(esc(bottleneck.leak.formula), "margin-top:4px;font-size:13px;line-height:1.5;color:#A8A3B5;")}
            <div style="margin-top:10px;">${chips}</div>
            ${p(`= ${esc(formatMoney(bottleneck.leak.result.amount))} <span style="font-size:14px;font-weight:500;color:#C9C5D4;">${esc(bottleneck.leak.result.label)}</span>`, "margin-top:10px;font-size:32px;line-height:1.1;font-weight:700;color:#F28D3D;")}
            ${bottleneck.leak.note ? p(esc(bottleneck.leak.note), "margin-top:8px;font-size:13px;line-height:1.5;color:#C9C5D4;") : ""}
          </td></tr></table>

          ${p(esc(resultsPage.stepsLabel), `margin-top:22px;font-size:13px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:${NAVY};`)}
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:10px;">${steps}</table>

          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:8px;"><tr><td style="background-color:#FFF6EE;border-left:4px solid ${ORANGE};border-radius:10px;padding:14px 16px;">
            ${p(esc(result.insight.title), `font-size:15px;font-weight:700;color:${NAVY};`)}
            ${p(esc(result.insight.body), `margin-top:4px;font-size:14px;line-height:1.6;color:${BODY};`)}
          </td></tr></table>
        </td></tr>
        <tr><td style="height:16px;line-height:16px;font-size:0;">&nbsp;</td></tr>

        <!-- All systems -->
        <tr><td style="${CARD}padding:24px 26px 14px;">
          ${p(esc(resultsPage.systemsHeading), `font-size:18px;font-weight:700;color:${NAVY};`)}
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:8px;">${systemRows}</table>
        </td></tr>
        <tr><td style="height:16px;line-height:16px;font-size:0;">&nbsp;</td></tr>

        <!-- Personal card -->
        <tr><td style="${CARD}padding:24px 26px;background-color:#FFFDFA;">
          <div style="text-align:center;"><img src="${asset("/andres-headshot-email.png")}" alt="Andres Diaz" width="120" height="120" style="display:inline-block;width:120px;height:120px;border:0;"></div>
          ${p(esc(personal.emailGreeting(lead.firstName)), `margin-top:6px;text-align:center;font-size:21px;line-height:1.3;font-weight:700;color:${NAVY};`)}
          ${p(esc(personal.emailBody(bottleneck.name)), `margin:10px auto 0;max-width:460px;text-align:center;font-size:15px;line-height:1.65;color:${BODY};`)}
          ${starterExtra ? `<div style="margin-top:14px;">${starterExtra}</div>` : ""}
          <div style="margin-top:18px;text-align:center;">
            <a href="${esc(opts.calendlyUrl)}" style="display:inline-block;background-color:${ORANGE};color:${NAVY};font-family:${FONT_STACK};font-size:17px;font-weight:700;text-decoration:none;padding:15px 34px;border-radius:999px;">${esc(personal.emailButton)}</a>
            ${p(esc(personal.emailNote), "margin-top:12px;font-size:13px;line-height:1.5;color:#6E6880;")}
          </div>
          ${p(`${esc(personal.name)} <span style="font-weight:500;color:#6E6880;">${esc(personal.role)}</span>`, `margin-top:18px;text-align:center;font-size:14px;font-weight:700;color:${NAVY};`)}
        </td></tr>

        <tr><td style="padding:22px 10px 0;text-align:center;">
          ${p(`<a href="${esc(site.url)}" style="color:#6E6880;text-decoration:none;">${esc(site.displayUrl)}</a>`, "font-size:12px;")}
          ${p("You are receiving this email because you completed the 8-System Audit and asked for your results. If you would rather not hear from us, reply with the word unsubscribe and we will take you off the list.", "margin-top:8px;font-size:11px;line-height:1.6;color:#8E8A9A;")}
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;

  return { subject, html };
}
