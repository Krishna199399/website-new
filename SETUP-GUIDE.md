# Setup & Launch Guide

This freelance portfolio and lead-generation site is configured for **Krishna** (**Krishna Freelance** — `https://krishnafreelance.tech`) in **Belagavi, Karnataka** (`+91 81058 29199`, `krishnavhosmani1911@gmail.com`).

## 1. Environment Configuration (`.env.local` / Vercel)

Defaults are already set in `src/config/site.ts`, and can be overridden with environment variables:

```env
NEXT_PUBLIC_SITE_URL=https://krishnafreelance.tech
NEXT_PUBLIC_BRAND_NAME=Krishna Freelance
NEXT_PUBLIC_OWNER_NAME=Krishna
NEXT_PUBLIC_CITY=Belagavi
NEXT_PUBLIC_REGION=Karnataka
NEXT_PUBLIC_COUNTRY_CODE=IN
NEXT_PUBLIC_SERVICE_AREA=Freelancer in Belagavi, Karnataka · Local, Agencies & E-Com
NEXT_PUBLIC_PHONE_DISPLAY=+91 81058 29199
NEXT_PUBLIC_WHATSAPP_NUMBER=918105829199
NEXT_PUBLIC_CONTACT_EMAIL=krishnavhosmani1911@gmail.com
```

### Optional Automated Lead Delivery (`/api/lead`)

The contact form works out of the box with validated pre-filled WhatsApp (`https://wa.me/918105829199`) and `mailto:krishnavhosmani1911@gmail.com` handoffs. To also send automatic background alerts:

```env
# Option A: Send to your n8n / Make / custom AI automation webhook
LEAD_WEBHOOK_URL=https://your-automation-endpoint.example/webhook

# Option B: Send email alerts to krishnavhosmani1911@gmail.com via Resend
RESEND_API_KEY=re_xxxxxxxxx
RESEND_FROM_EMAIL=leads@krishnafreelance.tech
```

## 2. Post-Deploy Local SEO Checklist for Belagavi

1. Point `krishnafreelance.tech` DNS to your hosting provider (e.g., Vercel).
2. Verify `https://krishnafreelance.tech` in **Google Search Console** and submit `https://krishnafreelance.tech/sitemap.xml`.
3. Set up **Google Business Profile** and **Bing Places** in Belagavi, Karnataka using the exact same name (**Krishna Freelance**), phone (`+91 81058 29199`), and `https://krishnafreelance.tech`.
4. Add your GitHub and LinkedIn profile URLs to `sameAs` in `src/config/site.ts` so `Person` and `ProfessionalService` schema connect cleanly.
5. Share `https://krishnafreelance.tech/tools/growth-audit` directly with local Belagavi businesses and agencies on WhatsApp and LinkedIn to generate leads while Google rankings compound.
