"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Mail, MessageSquare, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatLeadSummary,
  validateLeadPayload,
  type ClientSegment,
  type LeadPayload,
} from "@/lib/contact";
import { trackConversionEvent } from "@/lib/analytics";

interface SubmitState {
  status: "idle" | "submitting" | "submitted" | "error";
  deliveryMode?: "server-dispatched" | "direct-handoff";
  whatsappUrl?: string;
  mailtoUrl?: string;
  summaryText?: string;
  serverError?: string;
}

function initialSegmentFromParam(raw: string | null): ClientSegment {
  if (raw === "agency" || raw === "ecommerce" || raw === "local") return raw;
  return "local";
}

export function LeadIntakeForm() {
  const searchParams = useSearchParams();
  const initialBrief = searchParams.get("brief") ?? "";
  const initialSegment = initialSegmentFromParam(searchParams.get("segment"));

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [businessType, setBusinessType] = useState<ClientSegment>(initialSegment);
  const [companyOrCity, setCompanyOrCity] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [serviceInterest, setServiceInterest] =
    useState<LeadPayload["serviceInterest"]>("combined");
  const [message, setMessage] = useState(initialBrief);
  const [trap, setTrap] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});

    const rawPayload = {
      name,
      email,
      phone,
      businessType,
      companyOrCity,
      websiteUrl,
      serviceInterest,
      message,
      trap,
    };

    const validation = validateLeadPayload(rawPayload);
    if (!validation.ok) {
      setFieldErrors(validation.errors);
      return;
    }

    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/lead/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });

      const body = (await response.json()) as {
        ok?: boolean;
        errors?: Record<string, string>;
        deliveryMode?: "server-dispatched" | "direct-handoff";
        whatsappUrl?: string;
        mailtoUrl?: string;
        summaryText?: string;
        error?: string;
      };

      if (!response.ok || !body.ok) {
        if (body.errors) setFieldErrors(body.errors);
        setSubmitState({
          status: "error",
          serverError: body.error ?? "Please review the highlighted fields.",
        });
        return;
      }

      const summary = body.summaryText ?? formatLeadSummary(validation.data);
      trackConversionEvent({
        event: "lead_form_submit",
        path: "/contact/",
        label: `${validation.data.businessType}:${validation.data.serviceInterest}`,
      });
      setSubmitState({
        status: "submitted",
        deliveryMode: body.deliveryMode ?? "direct-handoff",
        whatsappUrl:
          body.whatsappUrl ??
          buildWhatsAppUrl(siteConfig.whatsappNumber, summary),
        mailtoUrl:
          body.mailtoUrl ??
          buildMailtoUrl(
            siteConfig.contactEmail,
            `Project inquiry from ${validation.data.name}`,
            summary
          ),
        summaryText: summary,
      });
    } catch {
      const summary = formatLeadSummary(validation.data);
      setSubmitState({
        status: "submitted",
        deliveryMode: "direct-handoff",
        whatsappUrl: buildWhatsAppUrl(siteConfig.whatsappNumber, summary),
        mailtoUrl: buildMailtoUrl(
          siteConfig.contactEmail,
          `Project inquiry from ${validation.data.name}`,
          summary
        ),
        summaryText: summary,
      });
    }
  }

  if (submitState.status === "submitted") {
    return (
      <div className="studio-tab-panel min-w-0 rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-8">
        <div className="flex items-center gap-2.5 text-[var(--positive)]">
          <CheckCircle2 className="h-5 w-5" strokeWidth={1.5} />
          <h2 className="text-[20px] font-medium text-[var(--ink-primary)]">
            {submitState.deliveryMode === "server-dispatched"
              ? "Project brief received"
              : "Your project brief is formatted and ready"}
          </h2>
        </div>

        <p className="mt-3 text-[15px] leading-6 text-[var(--ink-secondary)]">
          {submitState.deliveryMode === "server-dispatched"
            ? "Your inquiry has been dispatched. For fastest reply, you can also open this formatted brief in WhatsApp right now."
            : "Send your formatted brief directly via WhatsApp or your email app below so nothing gets missed."}
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={submitState.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="studio-btn inline-flex h-11 items-center justify-center gap-2 rounded-[8px] bg-[var(--ink-primary)] px-5 text-[14px] font-medium text-[var(--bg-card)] hover:bg-[#322c24]"
          >
            <MessageSquare className="h-4 w-4" strokeWidth={1.5} />
            <span>Open in WhatsApp</span>
          </a>

          <a
            href={submitState.mailtoUrl}
            className="studio-btn inline-flex h-11 items-center justify-center gap-2 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-raised)] px-5 text-[14px] font-medium text-[var(--ink-primary)] hover:bg-[#e7dfd3]"
          >
            <Mail className="h-4 w-4 text-[var(--ink-secondary)]" strokeWidth={1.5} />
            <span>Open in Email</span>
          </a>
        </div>

        {submitState.summaryText ? (
          <pre className="mt-6 max-w-full overflow-x-auto break-words rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-4 font-mono text-[12px] leading-5 text-[var(--ink-secondary)] whitespace-pre-wrap">
            {submitState.summaryText}
          </pre>
        ) : null}

        <button
          type="button"
          onClick={() => setSubmitState({ status: "idle" })}
          className="mt-4 text-[13px] font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
        >
          Edit or submit another brief
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="min-w-0 rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-8"
    >
      <h2 className="text-[20px] font-medium text-[var(--ink-primary)]">
        Send a project brief
      </h2>
      <p className="mt-1.5 text-[14px] text-[var(--ink-secondary)]">
        Fill out the essentials below to dispatch or generate a one-click WhatsApp
        and email brief.
      </p>

      {/* Honeypot field hidden from human visitors */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="lead-company-trap">Leave blank</label>
        <input
          id="lead-company-trap"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={trap}
          onChange={(e) => setTrap(e.target.value)}
        />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="lead-name"
            className="block text-[14px] font-medium text-[var(--ink-primary)]"
          >
            Your name
          </label>
          <input
            id="lead-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Rohan Patil"
            className="mt-1.5 h-11 w-full rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 text-[14px]"
          />
          {fieldErrors.name ? (
            <p className="mt-1 text-[12px] text-[var(--negative)]">
              {fieldErrors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="lead-email"
            className="block text-[14px] font-medium text-[var(--ink-primary)]"
          >
            Email address
          </label>
          <input
            id="lead-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 h-11 w-full rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 text-[14px]"
          />
          {fieldErrors.email ? (
            <p className="mt-1 text-[12px] text-[var(--negative)]">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="lead-phone"
            className="block text-[14px] font-medium text-[var(--ink-primary)]"
          >
            WhatsApp / phone (optional)
          </label>
          <input
            id="lead-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 81058 29199"
            className="mt-1.5 h-11 w-full rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 text-[14px]"
          />
        </div>

        <div>
          <label
            htmlFor="lead-company"
            className="block text-[14px] font-medium text-[var(--ink-primary)]"
          >
            Business name or city
          </label>
          <input
            id="lead-company"
            type="text"
            required
            value={companyOrCity}
            onChange={(e) => setCompanyOrCity(e.target.value)}
            placeholder="Shree Dental, Belagavi"
            className="mt-1.5 h-11 w-full rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 text-[14px]"
          />
          {fieldErrors.companyOrCity ? (
            <p className="mt-1 text-[12px] text-[var(--negative)]">
              {fieldErrors.companyOrCity}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="lead-segment"
            className="block text-[14px] font-medium text-[var(--ink-primary)]"
          >
            Business segment
          </label>
          <select
            id="lead-segment"
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value as ClientSegment)}
            className="mt-1.5 h-11 w-full rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] px-3 text-[14px]"
          >
            <option value="local">Local business</option>
            <option value="agency">Digital agency</option>
            <option value="ecommerce">E-commerce brand</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="lead-service"
            className="block text-[14px] font-medium text-[var(--ink-primary)]"
          >
            Primary focus
          </label>
          <select
            id="lead-service"
            value={serviceInterest}
            onChange={(e) =>
              setServiceInterest(
                e.target.value as LeadPayload["serviceInterest"]
              )
            }
            className="mt-1.5 h-11 w-full rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] px-3 text-[14px]"
          >
            <option value="combined">Fullstack + SEO + AI Automation</option>
            <option value="fullstack">Fullstack website or web app</option>
            <option value="seo">Local or e-commerce SEO</option>
            <option value="automation">WhatsApp / email AI automation</option>
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="lead-website"
          className="block text-[14px] font-medium text-[var(--ink-primary)]"
        >
          Existing website URL (optional)
        </label>
        <input
          id="lead-website"
          type="text"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
          placeholder="https://yourbusiness.com"
          className="mt-1.5 h-11 w-full rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 text-[14px]"
        />
        {fieldErrors.websiteUrl ? (
          <p className="mt-1 text-[12px] text-[var(--negative)]">
            {fieldErrors.websiteUrl}
          </p>
        ) : null}
      </div>

      <div className="mt-5">
        <label
          htmlFor="lead-message"
          className="block text-[14px] font-medium text-[var(--ink-primary)]"
        >
          What outcome do you want
        </label>
        <textarea
          id="lead-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me what your business does, where leads currently stall, and what you want built or improved."
          className="mt-1.5 w-full rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] p-3.5 text-[14px] leading-6"
        />
        {fieldErrors.message ? (
          <p className="mt-1 text-[12px] text-[var(--negative)]">
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      {submitState.status === "error" && submitState.serverError ? (
        <p className="mt-4 text-[13px] text-[var(--negative)]">
          {submitState.serverError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitState.status === "submitting"}
        className="studio-btn mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-[8px] bg-[var(--ink-primary)] px-6 text-[14px] font-medium text-[var(--bg-card)] hover:bg-[#322c24] disabled:opacity-60"
      >
        <Send className="h-4 w-4" strokeWidth={1.5} />
        <span>
          {submitState.status === "submitting"
            ? "Preparing brief..."
            : "Prepare & send inquiry"}
        </span>
      </button>
    </form>
  );
}
