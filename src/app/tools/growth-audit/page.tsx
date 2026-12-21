import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildToolJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { GrowthAuditTool } from "@/components/GrowthAuditTool";

export const metadata: Metadata = {
  title: "Free Website, SEO & AI Automation Audit Calculator",
  description:
    "Score your website foundation, local or e-commerce search visibility, and WhatsApp lead follow-up speed in 60 seconds and get an ordered action plan.",
  alternates: {
    canonical: "/tools/growth-audit/",
  },
};

export default function GrowthAuditPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Growth Audit Tool", path: "/tools/growth-audit/" },
  ]);
  const toolJsonLd = buildToolJsonLd();

  return (
    <>
      <JsonLd id="tool-breadcrumb" data={breadcrumb} />
      <JsonLd id="tool-schema" data={toolJsonLd} />

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-[12px] text-[var(--accent)]">
              Free interactive tool
            </p>
            <h1 className="mt-3 text-[34px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[42px]">
              Website, SEO & AI automation readiness audit
            </h1>
            <p className="mt-4 text-[17px] leading-7 text-[var(--ink-secondary)]">
              Find out which layer is holding back leads right now—slow pages,
              missing search intent pages, or delayed WhatsApp/email follow-ups—and
              send your brief directly if you want help fixing it.
            </p>
          </div>

          <div className="mt-10">
            <GrowthAuditTool />
          </div>
        </div>
      </section>
    </>
  );
}
