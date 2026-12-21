export const ALLOWED_CONVERSION_EVENTS = [
  "whatsapp_click",
  "email_click",
  "phone_click",
  "growth_audit_complete",
  "lead_form_submit",
] as const;

export type ConversionEventName = (typeof ALLOWED_CONVERSION_EVENTS)[number];

export interface ConversionEventPayload {
  event: ConversionEventName;
  path: string;
  label?: string;
}

const ALLOWED_SET = new Set<string>(ALLOWED_CONVERSION_EVENTS);

/**
 * Validates incoming conversion telemetry payloads with zero PII storage.
 */
export function validateConversionEvent(
  raw: unknown
): { ok: true; data: ConversionEventPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Invalid event body." };
  }

  const record = raw as Record<string, unknown>;
  const event = typeof record.event === "string" ? record.event.trim() : "";
  if (!ALLOWED_SET.has(event)) {
    return { ok: false, error: "Unsupported event name." };
  }

  const rawPath = typeof record.path === "string" ? record.path.trim() : "/";
  const path = (rawPath.startsWith("/") ? rawPath : `/${rawPath}`).slice(0, 160);

  const rawLabel = typeof record.label === "string" ? record.label.trim() : "";
  const label = rawLabel
    ? rawLabel.replace(/\s+/g, " ").slice(0, 80)
    : undefined;

  return {
    ok: true,
    data: {
      event: event as ConversionEventName,
      path,
      label,
    },
  };
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Dispatches conversion events to optional GA4 and first-party /api/events/ without blocking navigation.
 */
export function trackConversionEvent(payload: ConversionEventPayload): void {
  if (typeof window === "undefined") return;

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", payload.event, {
        page_path: payload.path,
        event_label: payload.label,
      });
    }

    const serialized = JSON.stringify(payload);
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([serialized], { type: "application/json" });
      if (navigator.sendBeacon("/api/events/", blob)) {
        return;
      }
    }

    void fetch("/api/events/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: serialized,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Telemetry must never degrade interactive clicks or form submission.
  }
}
