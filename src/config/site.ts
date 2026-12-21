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
  const fallback = "https://krishnafreelance.tech";
  if (!rawUrl || !rawUrl.trim()) return fallback;
  const trimmed = rawUrl.trim().replace(/\/+$/, "");
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export const siteConfig: SiteConfig = {
  brandName: process.env.NEXT_PUBLIC_BRAND_NAME?.trim() || "Krishna Freelance",
  brandTagline:
    "Freelance fullstack web development, Belagavi local & e-commerce SEO, and WhatsApp AI automation.",
  ownerName: process.env.NEXT_PUBLIC_OWNER_NAME?.trim() || "Krishna",
  roleTitle: "Freelance Fullstack Developer, SEO Strategist & AI Automation Engineer",
  siteUrl: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  city: process.env.NEXT_PUBLIC_CITY?.trim() || "Belagavi",
  region: process.env.NEXT_PUBLIC_REGION?.trim() || "Karnataka",
  countryCode: process.env.NEXT_PUBLIC_COUNTRY_CODE?.trim() || "IN",
  serviceAreaLabel:
    process.env.NEXT_PUBLIC_SERVICE_AREA?.trim() ||
    "Freelancer in Belagavi, Karnataka · Local, Agencies & E-Com",
  phoneDisplay:
    process.env.NEXT_PUBLIC_PHONE_DISPLAY?.trim() || "+91 81058 29199",
  // Digits with country code (91 for India) used for https://wa.me/918105829199
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "918105829199",
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
    "krishnavhosmani1911@gmail.com",
  responseWindow: "Replies within 4 business hours",
  availabilityNote: "Work directly with me — open for 2 freelance projects this month",
  sameAs: [
    "https://github.com/Krishna199399",
    // Add LinkedIn, YouTube, X, or Google Business Profile URLs when ready.
  ],
  nav: [
    { label: "Services", href: "/services/" },
    { label: "Solutions", href: "/solutions/" },
    { label: "Work", href: "/work/" },
    { label: "Audit Tool", href: "/tools/growth-audit/" },
    { label: "Pricing", href: "/pricing/" },
    { label: "Insights", href: "/insights/" },
    { label: "Contact", href: "/contact/" },
  ],
};

/**
 * Ensures page routes end with a trailing slash while keeping static
 * filenames with extensions (e.g. /sitemap.xml, /brand-logo.png) untouched.
 */
export function withTrailingSlash(path: string): string {
  const withLeading = path.startsWith("/") ? path : `/${path}`;
  const hashIdx = withLeading.indexOf("#");
  const hash = hashIdx >= 0 ? withLeading.slice(hashIdx) : "";
  const withoutHash = hashIdx >= 0 ? withLeading.slice(0, hashIdx) : withLeading;

  const queryIdx = withoutHash.indexOf("?");
  const query = queryIdx >= 0 ? withoutHash.slice(queryIdx) : "";
  const pathname = queryIdx >= 0 ? withoutHash.slice(0, queryIdx) : withoutHash;

  const cleanPathname = pathname.replace(/\/+$/, "") || "/";
  if (cleanPathname === "/") {
    return `/${query}${hash}`;
  }
  const hasFileExtension = /\/[^/]+\.[a-z0-9]+$/i.test(cleanPathname);
  const normalized = hasFileExtension ? cleanPathname : `${cleanPathname}/`;
  return `${normalized}${query}${hash}`;
}

export function isRouteActive(pathname: string, href: string): boolean {
  const current = withTrailingSlash(pathname || "/");
  const target = withTrailingSlash(href);
  if (target === "/") return current === "/";
  return current === target || current.startsWith(target);
}

export function absoluteUrl(path: string): string {
  return `${siteConfig.siteUrl}${withTrailingSlash(path)}`;
}
