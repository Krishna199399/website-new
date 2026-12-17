export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  brandName: string;
  brandTagline: string;
  ownerName: string;
  roleTitle: string;
  siteUrl: string;
  city: string;
  region: string;
  countryCode: string;
  serviceAreaLabel: string;
  phoneDisplay: string;
  whatsappNumber: string;
  contactEmail: string;
  responseWindow: string;
  availabilityNote: string;
  sameAs: string[];
  nav: NavItem[];
}

function normalizeSiteUrl(rawUrl: string | undefined): string {
  const fallback = "https://example.com";
  if (!rawUrl || !rawUrl.trim()) return fallback;
  const trimmed = rawUrl.trim().replace(/\/+$/, "");
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export const siteConfig: SiteConfig = {
  brandName: process.env.NEXT_PUBLIC_BRAND_NAME?.trim() || "Krishna Digital",
  brandTagline:
    "Fullstack web development, Belagavi local & e-commerce SEO, and WhatsApp AI automation.",
  ownerName: process.env.NEXT_PUBLIC_OWNER_NAME?.trim() || "Krishna",
  roleTitle: "Fullstack Developer, SEO Strategist & AI Automation Engineer",
  siteUrl: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  city: process.env.NEXT_PUBLIC_CITY?.trim() || "Belagavi",
  region: process.env.NEXT_PUBLIC_REGION?.trim() || "Karnataka",
  countryCode: process.env.NEXT_PUBLIC_COUNTRY_CODE?.trim() || "IN",
  serviceAreaLabel:
    process.env.NEXT_PUBLIC_SERVICE_AREA?.trim() ||
    "Belagavi, Karnataka · Agencies & E-Commerce Teams",
  phoneDisplay:
    process.env.NEXT_PUBLIC_PHONE_DISPLAY?.trim() || "+91 81058 29199",
  // Digits with country code (91 for India) used for https://wa.me/918105829199
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "918105829199",
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
    "krishnavhosmani1911@gmail.com",
  responseWindow: "Replies within 4 business hours",
  availabilityNote: "Open for 2 new client builds or retainers this month",
  sameAs: [
    // Add your real profiles before launch:
    // "https://github.com/your-handle",
    // "https://www.linkedin.com/in/your-handle",
  ],
  nav: [
    { label: "Services", href: "/services" },
    { label: "Solutions", href: "/solutions" },
    { label: "Work", href: "/work" },
    { label: "Audit Tool", href: "/tools/growth-audit" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
};

export function absoluteUrl(path: string): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  if (cleanPath === "/") return siteConfig.siteUrl;
  return `${siteConfig.siteUrl}${cleanPath}`;
}
