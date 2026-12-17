export type ClientSegment = "local" | "agency" | "ecommerce";

export interface LeadPayload {
  name: string;
  email: string;
  phone?: string;
  businessType: ClientSegment;
  companyOrCity: string;
  websiteUrl?: string;
  serviceInterest: "fullstack" | "seo" | "automation" | "combined";
  message: string;
  trap?: string;
}

export type ValidationResult =
  | { ok: true; data: LeadPayload }
  | { ok: false; errors: Record<string, string> };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function sanitizePhoneDigits(rawPhone: string | undefined): string {
  if (!rawPhone) return "";
  const digits = rawPhone.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15 ? digits : "";
}

export function buildWhatsAppUrl(
  phoneNumber: string | undefined,
  message: string
): string {
  const digits = sanitizePhoneDigits(phoneNumber);
  const encoded = encodeURIComponent(message.trim());
  if (digits) {
    return `https://wa.me/${digits}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export function buildMailtoUrl(
  recipientEmail: string,
  subject: string,
  body: string
): string {
  const cleanEmail = recipientEmail.trim();
  const params = new URLSearchParams({
    subject: subject.trim(),
    body: body.trim(),
  });
  return `mailto:${cleanEmail}?${params.toString().replace(/\+/g, "%20")}`;
}

export function normalizeWebsiteUrl(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function validateLeadPayload(input: unknown): ValidationResult {
  if (!input || typeof input !== "object") {
    return { ok: false, errors: { form: "Invalid request payload." } };
  }

  const record = input as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const name = typeof record.name === "string" ? record.name.trim() : "";
  const email = typeof record.email === "string" ? record.email.trim() : "";
  const phone = typeof record.phone === "string" ? record.phone.trim() : "";
  const companyOrCity =
    typeof record.companyOrCity === "string" ? record.companyOrCity.trim() : "";
  const websiteUrlRaw =
    typeof record.websiteUrl === "string" ? record.websiteUrl.trim() : "";
  const message =
    typeof record.message === "string" ? record.message.trim() : "";
  const trap = typeof record.trap === "string" ? record.trap.trim() : "";

  const businessType =
    record.businessType === "local" ||
    record.businessType === "agency" ||
    record.businessType === "ecommerce"
      ? record.businessType
      : null;

  const serviceInterest =
    record.serviceInterest === "fullstack" ||
    record.serviceInterest === "seo" ||
    record.serviceInterest === "automation" ||
    record.serviceInterest === "combined"
      ? record.serviceInterest
      : null;

  if (name.length < 2 || name.length > 80) {
    errors.name = "Please enter your name (2-80 characters).";
  }

  if (!EMAIL_RE.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!businessType) {
    errors.businessType = "Select the business type that fits best.";
  }

  if (!serviceInterest) {
    errors.serviceInterest = "Select the area you want help with.";
  }

  if (companyOrCity.length < 2 || companyOrCity.length > 100) {
    errors.companyOrCity = "Enter your business name or city.";
  }

  if (message.length < 10 || message.length > 2000) {
    errors.message = "Share at least a short 10-character summary of your goal.";
  }

  let normalizedUrl: string | undefined;
  if (websiteUrlRaw) {
    const candidate = normalizeWebsiteUrl(websiteUrlRaw);
    try {
      if (candidate) {
        const parsed = new URL(candidate);
        if (!parsed.hostname.includes(".")) {
          errors.websiteUrl = "Enter a valid website domain (e.g. example.com).";
        } else {
          normalizedUrl = parsed.toString();
        }
      }
    } catch {
      errors.websiteUrl = "Enter a valid website URL.";
    }
  }

  if (Object.keys(errors).length > 0 || !businessType || !serviceInterest) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      phone: phone || undefined,
      businessType,
      companyOrCity,
      websiteUrl: normalizedUrl,
      serviceInterest,
      message,
      trap: trap || undefined,
    },
  };
}

const SEGMENT_LABELS: Record<ClientSegment, string> = {
  local: "Local Business",
  agency: "Digital Agency",
  ecommerce: "E-Commerce Brand",
};

const SERVICE_LABELS: Record<LeadPayload["serviceInterest"], string> = {
  fullstack: "Fullstack Web / App Build",
  seo: "Local / E-Commerce SEO & GEO",
  automation: "AI Lead & Workflow Automation",
  combined: "Combined Web + SEO + Automation System",
};

export function formatLeadSummary(payload: LeadPayload): string {
  const lines = [
    `New Project Inquiry`,
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    ...(payload.phone ? [`Phone / WhatsApp: ${payload.phone}`] : []),
    `Segment: ${SEGMENT_LABELS[payload.businessType]}`,
    `Business / City: ${payload.companyOrCity}`,
    ...(payload.websiteUrl ? [`Website: ${payload.websiteUrl}`] : []),
    `Focus: ${SERVICE_LABELS[payload.serviceInterest]}`,
    ``,
    `Project Goal:`,
    payload.message,
  ];
  return lines.join("\n");
}
