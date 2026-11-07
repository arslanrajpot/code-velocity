import { site } from "@/content/site";
import { contactMethodLabel, serviceLabel, toInquiry, validateInquiry, type Inquiry } from "@/lib/inquiry";

/**
 * Project inquiry endpoint. Emails each inquiry to the studio inbox.
 *
 * Provider, in order of preference:
 *   BREVO_API_KEY   Brevo transactional email (thecodevelocity.com is already
 *                   authenticated in Brevo: DKIM + DMARC)
 *   RESEND_API_KEY  Resend, as an alternative
 * Optional:
 *   CONTACT_TO_EMAIL    inbox(es), comma-separated. Defaults to site.contact.email
 *   CONTACT_FROM_EMAIL  sender on the authenticated domain.
 *                       Defaults to "Code Velocity Website <website@thecodevelocity.com>"
 *
 * It only responds `ok: true` after the provider accepts the message. The
 * contact form also files every inquiry with Netlify Forms in parallel, so an
 * email outage never loses an inquiry (see public/__forms.html).
 */

const DEFAULT_FROM = "Code Velocity Website <website@thecodevelocity.com>";

/** Splits "Name <email>" into its parts. */
function parseAddress(value: string) {
  const match = value.match(/^\s*(.*?)\s*<([^>]+)>\s*$/);
  return match ? { name: match[1] || undefined, email: match[2].trim() } : { name: undefined, email: value.trim() };
}

type Email = { from: string; to: string[]; replyTo: { email: string; name: string }; subject: string; text: string; html: string };

async function sendWithBrevo(apiKey: string, email: Email) {
  const sender = parseAddress(email.from);
  return fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": apiKey, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      sender: { email: sender.email, name: sender.name ?? site.name },
      to: email.to.map((address) => ({ email: address })),
      replyTo: email.replyTo,
      subject: email.subject,
      textContent: email.text,
      htmlContent: email.html,
    }),
    signal: AbortSignal.timeout(10_000),
  });
}

async function sendWithResend(apiKey: string, email: Email) {
  return fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: email.from,
      to: email.to,
      reply_to: email.replyTo.email,
      subject: email.subject,
      text: email.text,
      html: email.html,
    }),
    signal: AbortSignal.timeout(10_000),
  });
}

/** Sends once, retrying a single time on a network error or a 5xx/429 response. */
async function deliver(send: () => Promise<Response>) {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const response = await send();
      if (response.ok) return true;
      const retryable = response.status >= 500 || response.status === 429;
      console.error(`[contact] Email provider rejected the inquiry (attempt ${attempt}):`, response.status, await response.text());
      if (!retryable) return false;
    } catch (error) {
      console.error(`[contact] Could not reach the email provider (attempt ${attempt}):`, error);
    }
    if (attempt === 1) await new Promise((resolve) => setTimeout(resolve, 800));
  }
  return false;
}

const RATE_LIMIT = { windowMs: 10 * 60 * 1000, max: 5 };
// Best-effort, per-instance limiter. Use a shared store (e.g. Redis) if you run several instances.
const recent = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((time) => now - time < RATE_LIMIT.windowMs);
  hits.push(now);
  recent.set(key, hits);
  if (recent.size > 5000) recent.clear();
  return hits.length > RATE_LIMIT.max;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function emailBody(inquiry: Inquiry) {
  const rows: Array<[string, string]> = [
    ["Name", inquiry.name],
    ["Email", inquiry.email],
    ["Company", inquiry.company || "—"],
    ["Looking to build", serviceLabel(inquiry.service)],
    ["Preferred contact", contactMethodLabel(inquiry.contactMethod)],
    ["Phone / WhatsApp", inquiry.phone || "—"],
    ["Budget", inquiry.budget || "—"],
    ["Timeline", inquiry.timeline || "—"],
  ];
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nProject overview:\n${inquiry.overview}`;
  const html = `<table cellpadding="6" style="font-family:sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="color:#555"><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table><p style="font-family:sans-serif;font-size:14px"><strong>Project overview</strong></p><p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(inquiry.overview)}</p>`;
  return { text, html };
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, code: "bad_request" }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field, so reject without sending.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return Response.json({ ok: false, code: "rejected" }, { status: 400 });
  }

  const inquiry = toInquiry(body);
  const errors = validateInquiry(inquiry);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, code: "invalid", errors }, { status: 422 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return Response.json({ ok: false, code: "rate_limited" }, { status: 429 });
  }

  const brevoKey = process.env.BREVO_API_KEY;
  const resendKey = process.env.RESEND_API_KEY;
  if (!brevoKey && !resendKey) {
    console.error("[contact] Inquiry not emailed: set BREVO_API_KEY (or RESEND_API_KEY) to enable delivery.");
    return Response.json({ ok: false, code: "not_configured" }, { status: 503 });
  }

  const { text, html } = emailBody(inquiry);
  const email: Email = {
    from: process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
    to: (process.env.CONTACT_TO_EMAIL || site.contact.email).split(",").map((address) => address.trim()).filter(Boolean),
    replyTo: { email: inquiry.email, name: inquiry.name },
    subject: `New project inquiry: ${inquiry.name}${inquiry.company ? ` (${inquiry.company})` : ""}`,
    text,
    html,
  };

  const sent = await deliver(() => (brevoKey ? sendWithBrevo(brevoKey, email) : sendWithResend(resendKey!, email)));
  if (!sent) return Response.json({ ok: false, code: "send_failed" }, { status: 502 });

  return Response.json({ ok: true });
}
