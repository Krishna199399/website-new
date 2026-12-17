import { siteConfig } from "@/config/site";
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatLeadSummary,
  validateLeadPayload,
} from "@/lib/contact";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const validation = validateLeadPayload(body);
  if (!validation.ok) {
    return Response.json(
      { ok: false, errors: validation.errors },
      { status: 400 }
    );
  }

  const payload = validation.data;

  // Honeypot trap check
  if (payload.trap) {
    return Response.json({
      ok: true,
      deliveryMode: "direct-handoff",
    });
  }

  const summaryText = formatLeadSummary(payload);
  const whatsappUrl = buildWhatsAppUrl(siteConfig.whatsappNumber, summaryText);
  const mailtoUrl = buildMailtoUrl(
    siteConfig.contactEmail,
    `Project inquiry from ${payload.name}`,
    summaryText
  );

  let dispatched = false;

  // Optional webhook dispatch (connect n8n, Make, Zapier, or custom AI intake worker)
  const webhookUrl = process.env.LEAD_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: siteConfig.brandName,
          receivedAt: new Date().toISOString(),
          lead: payload,
          summaryText,
        }),
      });
      if (webhookRes.ok) dispatched = true;
    } catch {
      // Do not fail visitor handoff if webhook is unreachable; WhatsApp/mailto remain ready.
    }
  }

  // Optional Resend email delivery when RESEND_API_KEY and RESEND_FROM_EMAIL are configured
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const resendFrom = process.env.RESEND_FROM_EMAIL?.trim();
  if (resendKey && resendFrom && siteConfig.contactEmail !== "hello@yourdomain.com") {
    try {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [siteConfig.contactEmail],
          reply_to: payload.email,
          subject: `[Lead] ${payload.name} (${payload.businessType})`,
          text: summaryText,
        }),
      });
      if (emailRes.ok) dispatched = true;
    } catch {
      // Fall back gracefully to direct handoff links.
    }
  }

  return Response.json({
    ok: true,
    deliveryMode: dispatched ? "server-dispatched" : "direct-handoff",
    whatsappUrl,
    mailtoUrl,
    summaryText,
  });
}
