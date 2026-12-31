import { NextResponse } from "next/server";
import {
  buildVisitorConfirmationEmail,
  escapeHtml,
  getMailConfig,
  sendWithRateGuard,
} from "@/lib/resend-mail";

const ALLOWED_DISCIPLINES = new Set([
  "Brand Strategy & Creative",
  "UI/UX & Product Design",
  "Frontend / Web Engineering",
  "Software & AI Systems",
  "Strategy & Consulting",
]);

function normalizeUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (/^[a-z][a-z\d+.-]*:/i.test(trimmed) && !/^https?:\/\//i.test(trimmed)) {
    return null;
  }
  try {
    const parsed = new URL(
      /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
    );
    return /\.[a-z\d-]{2,}$/i.test(parsed.hostname) ? parsed.href : null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  let body: {
    name?: unknown;
    email?: unknown;
    discipline?: unknown;
    portfolioUrl?: unknown;
    note?: unknown;
    website?: unknown;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Silent honeypot check for automated spam bots
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const discipline =
    typeof body.discipline === "string" ? body.discipline.trim() : "";
  const portfolioRaw =
    typeof body.portfolioUrl === "string" ? body.portfolioUrl.trim() : "";
  const note = typeof body.note === "string" ? body.note.trim() : "";

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const normalizedPortfolio = normalizeUrl(portfolioRaw);

  if (
    !name ||
    name.length > 120 ||
    !emailValid ||
    email.length > 254 ||
    !ALLOWED_DISCIPLINES.has(discipline) ||
    portfolioRaw.length > 500 ||
    normalizedPortfolio === null ||
    note.length < 10 ||
    note.length > 5000
  ) {
    return NextResponse.json(
      { ok: false, error: "Please check all required application fields." },
      { status: 400 }
    );
  }

  const { apiKey, toEmail, fromEmail, siteUrl } = getMailConfig();
  if (!apiKey) {
    return NextResponse.json(
      { ok: false, error: "Resend API key is not configured on the server." },
      { status: 503 }
    );
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeDiscipline = escapeHtml(discipline);
  const safePortfolio = normalizedPortfolio ? escapeHtml(normalizedPortfolio) : "";
  const safeNote = escapeHtml(note).replace(/\n/g, "<br />");

  const studioHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #FDFDFC; padding: 28px 18px; color: #091A14;">
      <div style="max-width: 580px; margin: 0 auto; background: #FFFFFF; border: 1px solid #C2C8C3; border-radius: 16px; overflow: hidden;">
        <div style="background: #091A14; color: #FDFDFC; padding: 22px 26px;">
          <div style="font-size: 11px; letter-spacing: 1.6px; text-transform: uppercase; color: #C5A04B; margin-bottom: 6px;">Open Application</div>
          <h1 style="margin: 0; font-size: 20px; font-weight: 600; color: #FDFDFC;">${safeDiscipline}</h1>
        </div>
        <div style="padding: 24px 26px;">
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
            <tr>
              <td style="padding: 8px 0; font-size: 12px; color: #424845; width: 130px; border-bottom: 1px solid #F1F1F0;">Full name</td>
              <td style="padding: 8px 0; font-size: 14px; font-weight: 600; color: #091A14; border-bottom: 1px solid #F1F1F0;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-size: 12px; color: #424845; border-bottom: 1px solid #F1F1F0;">Email</td>
              <td style="padding: 8px 0; font-size: 14px; border-bottom: 1px solid #F1F1F0;"><a href="mailto:${safeEmail}" style="color: #091A14; font-weight: 600;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-size: 12px; color: #424845; border-bottom: 1px solid #F1F1F0;">Discipline</td>
              <td style="padding: 8px 0; font-size: 14px; font-weight: 600; color: #091A14; border-bottom: 1px solid #F1F1F0;">${safeDiscipline}</td>
            </tr>
            ${
              safePortfolio
                ? `<tr>
              <td style="padding: 8px 0; font-size: 12px; color: #424845;">Portfolio / LinkedIn</td>
              <td style="padding: 8px 0; font-size: 14px;"><a href="${safePortfolio}" style="color: #17733E; font-weight: 600;">${safePortfolio}</a></td>
            </tr>`
                : ""
            }
          </table>
          <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.8px; color: #424845; margin-bottom: 8px;">About Their Work</div>
          <div style="background: #F1F1F0; border-radius: 12px; padding: 16px; font-size: 14px; line-height: 1.65; color: #091A14;">
            ${safeNote}
          </div>
        </div>
      </div>
    </div>
  `.trim();

  const studioText = [
    "Open Application",
    "",
    `Full name: ${name}`,
    `Email: ${email}`,
    `Discipline: ${discipline}`,
    ...(normalizedPortfolio ? [`Portfolio / LinkedIn: ${normalizedPortfolio}`] : []),
    "",
    note,
  ].join("\n");

  const visitorConfirmation = buildVisitorConfirmationEmail({
    name,
    email,
    eyebrow: "Application Received",
    heading: "Thank you for introducing yourself, {firstName}.",
    leadCopy:
      "We've received your open application at Otherkind Technologies. We review thoughtful introductions carefully and will reach out to this email if there's a strong fit.",
    summaryRows: [
      { label: "Discipline", value: discipline },
      ...(normalizedPortfolio
        ? [{ label: "Portfolio link", value: normalizedPortfolio }]
        : []),
      { label: "Email", value: email },
    ],
    messageLabel: "Your note",
    messageBody: note,
    ctaLabel: "See how we work",
    ctaHref: `${siteUrl}/about`,
    studioEmail: toEmail,
  });

  const result = await sendWithRateGuard(
    apiKey,
    {
      from: fromEmail,
      to: [toEmail],
      reply_to: email,
      subject: `Open Application (${discipline}) | ${name}`,
      html: studioHtml,
      text: studioText,
    },
    {
      from: fromEmail,
      to: [email],
      reply_to: toEmail,
      subject: visitorConfirmation.subject,
      html: visitorConfirmation.html,
      text: visitorConfirmation.text,
    }
  );

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true, id: result.id });
}
