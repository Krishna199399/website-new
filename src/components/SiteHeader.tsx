"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageSquare, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/contact";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const quickWaUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    `Hi ${siteConfig.ownerName !== "Your Name" ? siteConfig.ownerName : ""} — I visited ${siteConfig.brandName} and want to discuss a website, SEO, or automation project.`
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-page)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex min-w-0 items-center gap-2.5 text-[var(--ink-primary)] studio-transition hover:opacity-80"
        >
          <span
            aria-hidden="true"
            className="grid h-6 w-6 shrink-0 place-items-center rounded-[6px] bg-[var(--ink-primary)] font-mono text-[11px] font-medium text-[var(--bg-card)]"
          >
            01
          </span>
          <span className="truncate text-[16px] font-medium tracking-[-0.01em] sm:text-[17px]">
            {siteConfig.brandName}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {siteConfig.nav.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                data-active={active}
                className={`nav-link-line whitespace-nowrap rounded-[8px] px-3 py-1.5 text-[14px] font-medium studio-transition ${
                  active
                    ? "text-[var(--ink-primary)]"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href={quickWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="studio-btn hidden h-9 items-center gap-2 whitespace-nowrap rounded-[8px] bg-[var(--ink-primary)] px-4 text-[14px] font-medium text-[var(--bg-card)] hover:bg-[#322c24] sm:inline-flex"
          >
            <MessageSquare className="h-4 w-4 text-[var(--bg-card)]" strokeWidth={1.5} />
            <span>WhatsApp chat</span>
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--ink-primary)] lg:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="studio-tab-panel border-t border-[var(--border-hairline)] bg-[var(--bg-card)] px-4 py-4 sm:px-6 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {siteConfig.nav.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex h-11 items-center rounded-[8px] px-3 text-[15px] font-medium studio-transition ${
                    active
                      ? "bg-[var(--bg-raised)] text-[var(--ink-primary)]"
                      : "text-[var(--ink-secondary)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={quickWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="studio-btn mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-[8px] bg-[var(--ink-primary)] px-4 text-[14px] font-medium text-[var(--bg-card)] sm:hidden"
            >
              <MessageSquare className="h-4 w-4" strokeWidth={1.5} />
              <span>Start WhatsApp chat</span>
            </a>
          </nav>
        </div>
      ) : null}
      <ScrollProgressBar />
    </header>
  );
}
