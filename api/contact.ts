export const config = { runtime: "edge" };

interface ContactPayload {
  name?: string;
  email?: string;
  organization?: string;
  services?: string;
  message?: string;
  _honey?: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== "POST") {
    return jsonResponse({ ok: false, error: "Method not allowed" }, 405);
  }

  let data: ContactPayload;
  try {
    data = (await req.json()) as ContactPayload;
  } catch {
    return jsonResponse({ ok: false, error: "Invalid JSON body" }, 400);
  }

  // Silent bot honeypot trap
  if (data._honey && data._honey.trim().length > 0) {
    return jsonResponse({ ok: true }, 200);
  }

  const name = (data.name || "").trim();
  const email = (data.email || "").trim();
  const organization = (data.organization || "").trim();
  const services = (data.services || "").trim();
  const message = (data.message || "").trim();

  if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
    return jsonResponse({ ok: false, error: "Missing or invalid required fields" }, 400);
  }

  const resendKey = (process.env.RESEND_API_KEY || "").trim();
  if (!resendKey) {
    return jsonResponse({ ok: false, reason: "not_configured" }, 501);
  }

  const toEmail = (process.env.CONTACT_TO_EMAIL || "7efnaw.ii@gmail.com").trim();
  const fromEmail = (
    process.env.RESEND_FROM || "Portfolio Contact <onboarding@resend.dev>"
  ).trim();

  const subject = `Portfolio Inquiry from ${name}${
    organization ? ` (${organization})` : ""
  }`;

  const plainText = [
    `New portfolio contact submission:`,
    ``,
    `Name: ${name}`,
    `Email: ${email}`,
    organization ? `Organization: ${organization}` : null,
    services ? `Services: ${services}` : null,
    ``,
    `Message:`,
    message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #1C1D20; max-width: 600px; margin: 0 auto; padding: 24px;">
      <h2 style="margin: 0 0 16px; font-size: 20px;">New Portfolio Inquiry</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <tr><td style="padding: 8px 12px; border-bottom: 1px solid #e5e7eb; font-weight: 600; width: 140px;">Name</td><td style="padding: 8px 12px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 8px 12px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Email</td><td style="padding: 8px 12px; border-bottom: 1px solid #e5e7eb;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
        ${organization ? `<tr><td style="padding: 8px 12px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Organization</td><td style="padding: 8px 12px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(organization)}</td></tr>` : ""}
        ${services ? `<tr><td style="padding: 8px 12px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Services</td><td style="padding: 8px 12px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(services)}</td></tr>` : ""}
      </table>
      <div style="padding: 16px; background: #f3f4f6; border-radius: 8px; white-space: pre-wrap; line-height: 1.6;">${escapeHtml(message)}</div>
    </div>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        text: plainText,
        html,
      }),
    });

    if (!res.ok) {
      const errData = (await res.json().catch(() => ({}))) as {
        message?: string;
      };
      return jsonResponse(
        { ok: false, error: errData.message || "Upstream email provider failed" },
        502
      );
    }

    return jsonResponse({ ok: true, provider: "resend" }, 200);
  } catch {
    return jsonResponse({ ok: false, error: "Email delivery error" }, 502);
  }
}
