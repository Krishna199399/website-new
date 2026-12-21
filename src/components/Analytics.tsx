"use client";

import { useEffect } from "react";
import Script from "next/script";
import {
  trackConversionEvent,
  type ConversionEventName,
} from "@/lib/analytics";

const RAW_GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() ?? "";
const GA_ID = /^G-[A-Z0-9]+$/i.test(RAW_GA_ID) ? RAW_GA_ID : "";

function classifyHref(href: string): ConversionEventName | null {
  if (href.startsWith("https://wa.me/") || href.startsWith("whatsapp:")) {
    return "whatsapp_click";
  }
  if (href.startsWith("mailto:")) return "email_click";
  if (href.startsWith("tel:")) return "phone_click";
  return null;
}

/**
 * Tracks WhatsApp, email, and phone conversions globally and conditionally loads GA4 when NEXT_PUBLIC_GA_ID is set.
 */
export function Analytics() {
  useEffect(() => {
    function handleDocumentClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const href = anchor.getAttribute("href") ?? "";
      const eventName = classifyHref(href);
      if (!eventName) return;

      const textLabel = (anchor.textContent ?? "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 60);

      trackConversionEvent({
        event: eventName,
        path: window.location.pathname || "/",
        label: textLabel || eventName,
      });
    }

    document.addEventListener("click", handleDocumentClick, { passive: true });
    return () => {
      document.removeEventListener("click", handleDocumentClick);
    };
  }, []);

  if (!GA_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
      </Script>
    </>
  );
}
