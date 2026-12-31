import { NextResponse } from "next/server";

const RESEND_API_URL = "https://api.resend.com/emails";
const DEFAULT_TO_EMAIL = "otherkindtechnologies@gmail.com";
const DEFAULT_FROM_EMAIL = "Otherkind Technologies <onboarding@resend.dev>";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: {
    name?: unknown;
    email?: unknown;
    organisation?: unknown;
    enquiryType?: unknown;
    service?: unknown;
    message?: unknown;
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
  const organisation =
    typeof body.organisation === "string" ? body.organisation.trim() : "";
  const enquiryType =
    typeof body.enquiryType === "string" && body.enquiryType.trim()
      ? body.enquiryType.trim()
      : typeof body.service === "string"
        ? body.service.trim()
        : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !emailValid || !enquiryType || message.length < 10) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Please provide your name, a valid email address, enquiry type, and a message of at least 10 characters.",
      },
      { status: 400 }
    );
  }

  if (
    name.length > 120 ||
    email.length > 254 ||
    organisation.length > 160 ||
    enquiryType.length > 120 ||
    message.length > 5000
  ) {
    return NextResponse.json(
      { ok: false, error: "One or more fields exceed the allowed character limit." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      { ok: false, error: "Resend API key is not configured on the server." },
      { status: 503 }
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;
  const subject = `New Enquiry (${enquiryType}) | ${name}`;

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeOrganisation = organisation ? escapeHtml(organisation) : "";
  const safeType = escapeHtml(enquiryType);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #FDFDFC; padding: 28px 18px; color: #091A14;">
      <div style="max-width: 580px; margin: 0 auto; background: #FFFFFF; border: 1px solid #C2C8C3; border-radius: 16px; overflow: hidden;">
        <div style="background: #091A14; color: #FDFDFC; padding: 22px 26px;">
          <div style="font-size: 11px; letter-spacing: 1.6px; text-transform: uppercase; color: #C5A04B; margin-bottom: 6px;">Website Enquiry</div>
          <h1 style="margin: 0; font-size: 20px; font-weight: 600; color: #FDFDFC;">${safeType}</h1>
        </div>
        <div style="padding: 24px 26px;">
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
            <tr>
              <td style="padding: 8px 0; font-size: 12px; color: #424845; width: 120px; border-bottom: 1px solid #F1F1F0;">Name</td>
              <td style="padding: 8px 0; font-size: 14px; font-weight: 600; color: #091A14; border-bottom: 1px solid #F1F1F0;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-size: 12px; color: #424845; border-bottom: 1px solid #F1F1F0;">Reply Email</td>
              <td style="padding: 8px 0; font-size: 14px; border-bottom: 1px solid #F1F1F0;"><a href="mailto:${safeEmail}" style="color: #091A14; font-weight: 600;">${safeEmail}</a></td>
            </tr>
            ${
              safeOrganisation
                ? `<tr>
              <td style="padding: 8px 0; font-size: 12px; color: #424845; border-bottom: 1px solid #F1F1F0;">Organisation</td>
              <td style="padding: 8px 0; font-size: 14px; font-weight: 600; color: #091A14; border-bottom: 1px solid #F1F1F0;">${safeOrganisation}</td>
            </tr>`
                : ""
            }
            <tr>
              <td style="padding: 8px 0; font-size: 12px; color: #424845;">About</td>
              <td style="padding: 8px 0; font-size: 14px; font-weight: 600; color: #091A14;">${safeType}</td>
            </tr>
          </table>
          <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.8px; color: #424845; margin-bottom: 8px;">Message</div>
          <div style="background: #F1F1F0; border-radius: 12px; padding: 16px; font-size: 14px; line-height: 1.65; color: #091A14;">
            ${safeMessage}
          </div>
        </div>
      </div>
    </div>
  `.trim();

  const text = [
    "Website Enquiry",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    ...(organisation ? [`Organisation: ${organisation}`] : []),
    `About: ${enquiryType}`,
    "",
    message,
  ].join("\n");

  try {
    const resendRes = await fetch(RESEND_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        html,
        text,
      }),
    });

    const data = (await resendRes.json().catch(() => null)) as {
      id?: string;
      message?: string;
    } | null;

    if (!resendRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: data?.message || "Failed to send email via Resend.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, id: data?.id });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Network error while contacting email service." },
      { status: 502 }
    );
  }
}
