"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import {
  FAQ_CATEGORIES,
  type FaqCategory,
  type FaqItem,
} from "@/data/faq";

interface FaqSectionProps {
  items: FaqItem[];
  showFilters?: boolean;
}

export function FaqSection({ items, showFilters = false }: FaqSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<"all" | FaqCategory>(
    "all"
  );
  const [openIds, setOpenIds] = useState<string[]>(() =>
    items.length > 0 ? [items[0].id] : []
  );

  const visibleItems =
    selectedCategory === "all"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  function toggleItem(id: string) {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((entry) => entry !== id) : [...prev, id]
    );
  }

  const allVisibleOpen =
    visibleItems.length > 0 &&
    visibleItems.every((item) => openIds.includes(item.id));

  function toggleAllVisible() {
    if (allVisibleOpen) {
      setOpenIds([]);
      return;
    }
    setOpenIds(visibleItems.map((item) => item.id));
  }

  return (
    <div>
      {showFilters ? (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter FAQ topics"
            className="flex flex-wrap gap-2"
          >
            {FAQ_CATEGORIES.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`studio-btn h-9 rounded-[8px] border px-3.5 text-[13px] font-medium ${
                    active
                      ? "border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-card)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleAllVisible}
            className="font-mono text-[12px] text-[var(--accent)] hover:text-[var(--accent-hover)]"
          >
            {allVisibleOpen ? "Collapse all" : "Expand all"}
          </button>
        </div>
      ) : null}

      <div className="divide-y divide-[var(--border-hairline)] rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)]">
        {visibleItems.map((item) => {
          const isOpen = openIds.includes(item.id);
          const panelId = `faq-panel-${item.id}`;
          const buttonId = `faq-btn-${item.id}`;

          return (
            <div key={item.id} className="px-4 py-4 sm:px-7 sm:py-5">
              <h3 className="text-[16px] font-medium leading-[1.35] text-[var(--ink-primary)] sm:text-[17px]">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-start justify-between gap-4 text-left"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`mt-0.5 h-5 w-5 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 ease-[var(--ease-studio)] ${
                      isOpen ? "rotate-180 text-[var(--accent)]" : ""
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
              </h3>

              {/* Kept mounted in SSR DOM via CSS grid-rows so Googlebot and AI crawlers index every answer */}
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="grid transition-[grid-template-rows,opacity] duration-250 ease-[var(--ease-studio)]"
                style={{
                  gridTemplateRows: isOpen ? "1fr" : "0fr",
                  opacity: isOpen ? 1 : 0,
                }}
              >
                <div className="overflow-hidden">
                  <p className="pt-3 text-[15px] leading-7 text-[var(--ink-secondary)]">
                    {item.answer}
                  </p>
                  <div className="pt-3">
                    <Link
                      href={item.relatedPath}
                      tabIndex={isOpen ? undefined : -1}
                      className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
                    >
                      <span>{item.relatedLabel}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-150 ease-[var(--ease-studio)] group-hover:translate-x-0.5"
                        strokeWidth={1.5}
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
