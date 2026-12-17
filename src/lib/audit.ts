import type { ClientSegment } from "./contact";

export type LoadStatus = "fast" | "average" | "slow" | "none";
export type VisibilityStatus = "page1" | "page2plus" | "invisible" | "unsure";
export type ResponseSpeed = "under5m" | "hours" | "nextday" | "manual";

export interface AuditInput {
  segment: ClientSegment;
  websiteUrl?: string;
  pageLoadFeeling: LoadStatus;
  googleVisibility: VisibilityStatus;
  leadResponseTime: ResponseSpeed;
  monthlyInquiries: number;
  manualHoursPerWeek: number;
}

export interface AuditPriority {
  pillar: "Web Foundation" | "Search & GEO" | "AI Automation";
  title: string;
  action: string;
}

export interface AuditResult {
  overallScore: number;
  pillars: {
    webFoundation: number;
    searchAndGeo: number;
    aiAutomation: number;
  };
  bandLabel: "Needs foundation" | "Untapped upside" | "Ready to scale";
  estimatedHoursReclaimedPerMonth: number;
  topPriorities: AuditPriority[];
  whatsappBrief: string;
}

const LOAD_SCORES: Record<LoadStatus, number> = {
  fast: 88,
  average: 62,
  slow: 34,
  none: 12,
};

const VISIBILITY_SCORES: Record<VisibilityStatus, number> = {
  page1: 86,
  page2plus: 54,
  invisible: 22,
  unsure: 36,
};

const RESPONSE_SCORES: Record<ResponseSpeed, number> = {
  under5m: 90,
  hours: 64,
  nextday: 36,
  manual: 18,
};

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

function segmentPriorityCopy(segment: ClientSegment): Record<
  AuditPriority["pillar"],
  AuditPriority
> {
  if (segment === "local") {
    return {
      "Web Foundation": {
        pillar: "Web Foundation",
        title: "Build fast service-area landing pages with WhatsApp click-to-chat",
        action:
          "Replace slow generic pages with sub-2s service pages featuring click-to-call, instant WhatsApp intake, and real local proof.",
      },
      "Search & GEO": {
        pillar: "Search & GEO",
        title: "Align LocalBusiness schema, city service pages, and Google Business Profile",
        action:
          "Create one dedicated page per core service + city intent, keep NAP identical across HTML and JSON-LD, and structure clear answers for Google & AI search.",
      },
      "AI Automation": {
        pillar: "AI Automation",
        title: "Automate sub-60-second WhatsApp & email lead qualification",
        action:
          "Route website forms, missed calls, and Google Business inquiries into an automated WhatsApp + email responder that qualifies scope and books calls.",
      },
    };
  }

  if (segment === "agency") {
    return {
      "Web Foundation": {
        pillar: "Web Foundation",
        title: "Ship custom Next.js client builds without page-builder bloat",
        action:
          "Move core agency and client sites to clean SSR/SSG Next.js builds with predictable Core Web Vitals and reusable component systems.",
      },
      "Search & GEO": {
        pillar: "Search & GEO",
        title: "Standardize technical SEO, Schema JSON-LD, and crawlable site architecture",
        action:
          "Bake structured data, clean URL hierarchies, and internal linking templates into every client launch instead of patching them post-launch.",
      },
      "AI Automation": {
        pillar: "AI Automation",
        title: "Automate client reporting, CRM handoffs, and lead routing",
        action:
          "Replace manual spreadsheet reporting and lead copy-pasting with scheduled API workflows and instant WhatsApp/Slack alerts.",
      },
    };
  }

  return {
    "Web Foundation": {
      pillar: "Web Foundation",
      title: "Cut mobile storefront latency and friction in product-to-cart flows",
      action:
        "Optimize landing and PDP performance, simplify mobile checkout/WhatsApp assist, and eliminate heavy client-side script waterfalls.",
    },
    "Search & GEO": {
      pillar: "Search & GEO",
      title: "Fix collection architecture, Product JSON-LD, and buyer-intent content",
      action:
        "Target high-intent category and comparison keywords with server-rendered Product/Offer schema and structured buying guides.",
    },
    "AI Automation": {
      pillar: "AI Automation",
      title: "Deploy WhatsApp cart recovery, order updates, and pre-sale FAQ triage",
      action:
        "Connect store webhooks to automated WhatsApp and email sequences for abandoned carts, back-in-stock alerts, and instant product Q&A.",
    },
  };
}

export function evaluateGrowthAudit(raw: AuditInput): AuditResult {
  const manualHours = clamp(raw.manualHoursPerWeek, 0, 80);
  const monthlyInquiries = clamp(raw.monthlyInquiries, 0, 5000);

  const webBase = LOAD_SCORES[raw.pageLoadFeeling];
  const webBonus = raw.websiteUrl && raw.websiteUrl.trim().length > 4 ? 6 : 0;
  const webFoundation = clamp(webBase + webBonus, 0, 100);

  const searchBase = VISIBILITY_SCORES[raw.googleVisibility];
  const inquiryBonus = monthlyInquiries >= 30 ? 8 : monthlyInquiries >= 10 ? 4 : 0;
  const searchAndGeo = clamp(searchBase + inquiryBonus, 0, 100);

  const responseBase = RESPONSE_SCORES[raw.leadResponseTime];
  const manualPenalty = Math.min(24, Math.round(manualHours * 0.6));
  const aiAutomation = clamp(responseBase - manualPenalty, 8, 100);

  const overallScore = clamp(
    (webFoundation + searchAndGeo + aiAutomation) / 3,
    0,
    100
  );

  const bandLabel: AuditResult["bandLabel"] =
    overallScore < 45
      ? "Needs foundation"
      : overallScore < 72
      ? "Untapped upside"
      : "Ready to scale";

  // Conservative estimate: automating repetitive intake/reporting typically targets ~60% of manual weekly hours.
  const estimatedHoursReclaimedPerMonth = Math.round(manualHours * 4 * 0.6);

  const copyMap = segmentPriorityCopy(raw.segment);
  const orderedPillars: Array<{
    key: AuditPriority["pillar"];
    score: number;
  }> = [
    { key: "Web Foundation", score: webFoundation },
    { key: "Search & GEO", score: searchAndGeo },
    { key: "AI Automation", score: aiAutomation },
  ];

  orderedPillars.sort((a, b) => a.score - b.score);
  const topPriorities = orderedPillars.map((entry) => copyMap[entry.key]);

  const segmentLabel =
    raw.segment === "local"
      ? "Local Business"
      : raw.segment === "agency"
      ? "Digital Agency"
      : "E-Commerce Brand";

  const briefLines = [
    `Hi — I ran the Growth & Automation Audit (${segmentLabel}).`,
    ...(raw.websiteUrl?.trim() ? [`Website: ${raw.websiteUrl.trim()}`] : []),
    `Scores -> Overall: ${overallScore}/100 | Web: ${webFoundation} | SEO & GEO: ${searchAndGeo} | AI Automation: ${aiAutomation}`,
    `Current inquiries/mo: ${monthlyInquiries} | Manual follow-up hrs/wk: ${manualHours}`,
    `Top priority flagged: ${topPriorities[0].title}`,
    `Can we discuss a practical plan?`,
  ];

  return {
    overallScore,
    pillars: {
      webFoundation,
      searchAndGeo,
      aiAutomation,
    },
    bandLabel,
    estimatedHoursReclaimedPerMonth,
    topPriorities,
    whatsappBrief: briefLines.join("\n"),
  };
}
