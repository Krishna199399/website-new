import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { absoluteUrl, siteConfig } from "@/config/site";
import { buildSiteGraphJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import SmoothScroll from "@/components/SmoothScroll";
import { BlueprintPaper } from "@/components/StudioMotifs";
import { Analytics } from "@/components/Analytics";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.brandName} — Web Apps, Local & E-Commerce SEO, AI Automation`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: siteConfig.brandTagline,
  alternates: {
    canonical: absoluteUrl("/"),
    types: {
      "application/rss+xml": [
        {
          url: absoluteUrl("/rss.xml"),
          title: `${siteConfig.brandName} RSS Feed`,
        },
      ],
    },
  },
  openGraph: {
    type: "website",
    url: absoluteUrl("/"),
    siteName: siteConfig.brandName,
    title: `${siteConfig.brandName} — Web Apps, Local & E-Commerce SEO, AI Automation`,
    description: siteConfig.brandTagline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandName} — Web Apps, SEO & AI Automation`,
    description: siteConfig.brandTagline,
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    other: {
      "msvalidate.01": "2EC4E014BB2FEC6241C19BFFABCC6DAE",
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const siteGraph = buildSiteGraphJsonLd();

  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${instrumentSerif.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-[var(--ink-primary)]">
        <JsonLd id="site-schema-graph" data={siteGraph} />
        <Analytics />
        <BlueprintPaper />
        <SmoothScroll>
          <div className="relative z-10 flex min-h-full flex-1 flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
