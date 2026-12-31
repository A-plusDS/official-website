const RESEND_API_URL = "https://api.resend.com/emails";
const DEFAULT_TO_EMAIL = "otherkindtechnologies@gmail.com";
const DEFAULT_FROM_EMAIL = "Otherkind Technologies <onboarding@resend.dev>";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cleanEnvValue(value: string | undefined): string {
  return (value ?? "").trim().replace(/^["']|["']$/g, "").trim();
}

export function getMailConfig() {
  const apiKey = cleanEnvValue(process.env.RESEND_API_KEY);
  const toEmail = cleanEnvValue(process.env.CONTACT_TO_EMAIL) || DEFAULT_TO_EMAIL;
  const fromEmail =
    cleanEnvValue(process.env.RESEND_FROM_EMAIL) || DEFAULT_FROM_EMAIL;
  const siteUrl =
    cleanEnvValue(process.env.NEXT_PUBLIC_SITE_URL) ||
    "https://www.otherkindtechnologies.com";

  return { apiKey, toEmail, fromEmail, siteUrl };
}

export interface ResendEmailPayload {
  from: string;
  to: string[];
  reply_to?: string;
  subject: string;
  html: string;
  text: string;
}

export interface ResendSendResult {
  ok: boolean;
  status: number;
  id?: string;
  error?: string;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function sendResendEmail(
  apiKey: string,
  payload: ResendEmailPayload,
  options?: { retryOnRateLimit?: boolean }
): Promise<ResendSendResult> {
  const attempt = async (): Promise<ResendSendResult> => {
    try {
      const resendRes = await fetch(RESEND_API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await resendRes.json().catch(() => null)) as {
        id?: string;
        message?: string;
      } | null;

      if (!resendRes.ok) {
        return {
          ok: false,
          status: resendRes.status,
          error: data?.message || "Failed to send email via Resend.",
        };
      }

      return { ok: true, status: resendRes.status, id: data?.id };
    } catch {
      return {
        ok: false,
        status: 502,
        error: "Network error while contacting email service.",
      };
    }
  };

  const first = await attempt();
  // Resend allows 2 requests/sec; pause briefly and retry once if throttled
  if (!first.ok && first.status === 429 && options?.retryOnRateLimit) {
    await sleep(650);
    return attempt();
  }
  return first;
}

export async function sendWithRateGuard(
  apiKey: string,
  studioPayload: ResendEmailPayload,
  visitorPayload: ResendEmailPayload
): Promise<ResendSendResult> {
  const studioResult = await sendResendEmail(apiKey, studioPayload);
  if (!studioResult.ok) {
    return studioResult;
  }

  // Space the second call by 550ms so free-tier 2 req/s Resend limits stay green
  await sleep(550);
  await sendResendEmail(apiKey, visitorPayload, { retryOnRateLimit: true });

  return studioResult;
}

export function buildVisitorConfirmationEmail({
  name,
  email,
  eyebrow,
  heading,
  leadCopy,
  summaryRows,
  messageLabel,
  messageBody,
  ctaLabel,
  ctaHref,
  studioEmail,
}: {
  name: string;
  email: string;
  eyebrow: string;
  heading: string;
  leadCopy: string;
  summaryRows: { label: string; value: string }[];
  messageLabel: string;
  messageBody: string;
  ctaLabel: string;
  ctaHref: string;
  studioEmail: string;
}): { subject: string; html: string; text: string } {
  const firstName = name.split(/\s+/)[0] || name;
  const safeEyebrow = escapeHtml(eyebrow);
  const safeHeading = escapeHtml(heading.replace("{firstName}", firstName));
  const safeLead = escapeHtml(leadCopy);
  const safeStudioEmail = escapeHtml(studioEmail);
  const safeCtaLabel = escapeHtml(ctaLabel);
  const safeCtaHref = escapeHtml(ctaHref);
  const safeMessageLabel = escapeHtml(messageLabel);
  const safeMessageBody = escapeHtml(messageBody).replace(/\n/g, "<br />");

  const summaryRowsHtml = summaryRows
    .map(
      (row, idx) => `
        <tr>
          <td style="padding: 9px 0; font-size: 12px; color: #424845; width: 128px; vertical-align: top;${
            idx < summaryRows.length - 1
              ? " border-bottom: 1px solid #E4E4E0;"
              : ""
          }">${escapeHtml(row.label)}</td>
          <td style="padding: 9px 0; font-size: 14px; font-weight: 500; color: #091A14; vertical-align: top;${
            idx < summaryRows.length - 1
              ? " border-bottom: 1px solid #E4E4E0;"
              : ""
          }">${escapeHtml(row.value)}</td>
        </tr>
      `
    )
    .join("");

  const html = `
    <div style="margin: 0; padding: 32px 16px; background-color: #F1F1F0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #091A14;">
      <div style="max-width: 600px; margin: 0 auto; background-color: #FDFDFC; border: 1px solid #C2C8C3; border-radius: 18px; overflow: hidden;">
        <!-- Brand Header -->
        <div style="background-color: #091A14; padding: 28px 32px;">
          <table role="presentation" style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="vertical-align: middle;">
                <span style="font-family: Georgia, 'Times New Roman', serif; font-size: 24px; font-weight: 500; letter-spacing: -0.02em; color: #FDFDFC;">
                  Otherkind
                </span>
                <span style="display: inline-block; width: 6px; height: 6px; border-radius: 999px; background-color: #28B463; margin-left: 6px; vertical-align: middle;"></span>
                <span style="display: inline-block; width: 6px; height: 6px; border-radius: 999px; background-color: #C5A04B; margin-left: 3px; vertical-align: middle;"></span>
                <div style="margin-top: 4px; font-size: 10px; letter-spacing: 0.24em; text-transform: uppercase; color: #B7CBC1;">
                  Technologies
                </div>
              </td>
              <td style="text-align: right; vertical-align: middle;">
                <span style="display: inline-block; padding: 5px 11px; border-radius: 999px; background-color: #0E1F19; border: 1px solid #394A43; font-size: 11px; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; color: #28B463;">
                  ${safeEyebrow}
                </span>
              </td>
            </tr>
          </table>
        </div>

        <!-- Body -->
        <div style="padding: 32px;">
          <h1 style="margin: 0 0 14px; font-family: Georgia, 'Times New Roman', serif; font-size: 30px; font-weight: 500; line-height: 1.15; letter-spacing: -0.015em; color: #091A14;">
            ${safeHeading}
          </h1>
          <p style="margin: 0 0 24px; font-size: 16px; line-height: 1.65; color: #424845;">
            ${safeLead}
          </p>

          <!-- Submitted Summary Card -->
          <div style="background-color: #F1F1F0; border-radius: 14px; padding: 20px 22px; margin-bottom: 24px;">
            <div style="font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #424845; margin-bottom: 10px;">
              What you shared
            </div>
            <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 14px;">
              ${summaryRowsHtml}
            </table>
            <div style="font-size: 11px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: #424845; margin-bottom: 6px;">
              ${safeMessageLabel}
            </div>
            <div style="font-size: 14px; line-height: 1.6; color: #091A14;">
              ${safeMessageBody}
            </div>
          </div>

          <!-- CTA + Direct Contact -->
          <table role="presentation" style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding-bottom: 24px;">
                <a href="${safeCtaHref}" style="display: inline-block; padding: 13px 24px; border-radius: 999px; background-color: #091A14; color: #FDFDFC; font-size: 14px; font-weight: 500; text-decoration: none;">
                  ${safeCtaLabel} &rarr;
                </a>
              </td>
            </tr>
          </table>

          <div style="border-top: 1px solid #E4E4E0; padding-top: 20px; font-size: 13px; line-height: 1.6; color: #424845;">
            Need to add context before we reply? Just reply directly to this email or write to
            <a href="mailto:${safeStudioEmail}" style="color: #091A14; font-weight: 500; text-decoration: underline; text-underline-offset: 3px;">${safeStudioEmail}</a>,
            or message us on WhatsApp at <strong style="color: #091A14;">+234 703 903 4353</strong>.
          </div>
        </div>

        <!-- Footer -->
        <div style="background-color: #091A14; padding: 18px 32px; font-size: 12px; color: #B7CBC1;">
          <table role="presentation" style="width: 100%; border-collapse: collapse;">
            <tr>
              <td>Otherkind Technologies</td>
              <td style="text-align: right; color: #90A89E;">Different thinking, better possibilities.</td>
            </tr>
          </table>
        </div>
      </div>
    </div>
  `.trim();

  const text = [
    safeHeading,
    "",
    leadCopy,
    "",
    "--- What you shared ---",
    ...summaryRows.map((r) => `${r.label}: ${r.value}`),
    "",
    `${messageLabel}:`,
    messageBody,
    "",
    `${ctaLabel}: ${ctaHref}`,
    `Email: ${studioEmail} | WhatsApp: +234 703 903 4353`,
    "",
    "Otherkind Technologies — Different thinking, better possibilities.",
  ].join("\n");

  return {
    subject:
      eyebrow === "Confirmation"
        ? "We've received your message | Otherkind Technologies"
        : "We've received your application | Otherkind Technologies",
    html,
    text,
  };
}
