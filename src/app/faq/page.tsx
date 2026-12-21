import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { faqs } from "@/data/faq";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { FaqSection } from "@/components/FaqSection";
import { CtaBand } from "@/components/CtaBand";
import { SplitText } from "@/components/motion";

export const metadata: Metadata = {
  title: `FAQ — Belagavi Websites, Local SEO & WhatsApp Automation`,
  description: `Clear answers on website engineering, local SEO timelines in ${siteConfig.city}, e-commerce Razorpay + WhatsApp automation, and NDA-safe agency partnerships.`,
  alternates: {
    canonical: "/faq/",
  },
};

export default function FaqPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "FAQ", path: "/faq/" },
  ]);

  return (
    <>
      <JsonLd id="faq-breadcrumb" data={breadcrumb} />
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[12px] text-[var(--accent)]">
            Frequently asked questions
          </p>
          <h1 className="mt-3 text-[34px] font-medium leading-[1.1] tracking-[-0.02em] text-[var(--ink-primary)] sm:text-[42px]">
            <SplitText text="Direct answers on" immediate />{" "}
            <SplitText
              text="websites, SEO & automation"
              className="serif-accent"
              immediate
              delay={0.14}
            />
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-7 text-[var(--ink-secondary)]">
            Practical answers for {siteConfig.city}, {siteConfig.region}{" "}
            businesses, digital agencies, and e-commerce teams evaluating a new
            build or search overhaul.
          </p>

          <div className="mt-10">
            <FaqSection items={faqs} showFilters />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
