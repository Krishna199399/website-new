import { validateConversionEvent } from "@/lib/analytics";

/**
 * Records first-party non-PII conversion events (WhatsApp/email/call clicks, audits, form submits).
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const validation = validateConversionEvent(body);
  if (!validation.ok) {
    return Response.json({ ok: false, error: validation.error }, { status: 400 });
  }

  const entry = {
    type: "conversion_event",
    ...validation.data,
    receivedAt: new Date().toISOString(),
  };

  console.info(JSON.stringify(entry));

  const webhookUrl = process.env.CONVERSION_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
      });
    } catch {
      // Do not fail telemetry acknowledgment if optional webhook is down.
    }
  }

  return Response.json({ ok: true });
}
