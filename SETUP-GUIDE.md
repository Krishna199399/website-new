# Setup & SEO / AEO / GEO Launch Guide

This freelance portfolio and lead-generation site is configured for **Krishna** (**Krishna Freelance** — `https://krishnafreelance.tech/`) in **Belagavi, Karnataka** (`+91 81058 29199`, `krishnavhosmani1911@gmail.com`).

## 1. Environment Configuration (`.env.local` on Hostinger VPS)

Defaults are already set in `src/config/site.ts`, and can be overridden in `/var/www/krishnafreelance/.env.local`:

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

# Optional Google Analytics 4 measurement ID
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Optional Lead & Telemetry Webhooks (`/api/lead/` & `/api/events/`)

The contact form works out of the box with validated pre-filled WhatsApp (`https://wa.me/918105829199`) and `mailto:krishnavhosmani1911@gmail.com` handoffs. Conversion clicks (`whatsapp_click`, `email_click`, `phone_click`, `growth_audit_complete`, `lead_form_submit`) also log structured JSON to server stdout (`pm2 logs krishnafreelance`).

```env
# Optional: forward validated form submissions to n8n / Make / CRM
LEAD_WEBHOOK_URL=https://your-automation-endpoint.example/lead

# Optional: forward non-PII conversion events (WhatsApp/email/audit clicks)
CONVERSION_WEBHOOK_URL=https://your-automation-endpoint.example/events

# Optional: send form email alerts to krishnavhosmani1911@gmail.com via Resend
RESEND_API_KEY=re_xxxxxxxxx
RESEND_FROM_EMAIL=leads@krishnafreelance.tech
```

## 2. Google Search Console, Bing/IndexNow & Google Business Profile

1. **Google Search Console (`https://search.google.com/search-console`):**
   - Add Domain property `krishnafreelance.tech` (verify via TXT DNS record) or URL-prefix `https://krishnafreelance.tech/`.
   - Open **Sitemaps** -> submit `https://krishnafreelance.tech/sitemap.xml`.
   - Open **URL Inspection** -> test `https://krishnafreelance.tech/` -> click **Request Indexing** (Google discovers your `192x192` `icon.png` favicon and `/brand-logo.png` schema logo automatically).
   - Confirm Search Generative AI eligibility is set to **Include**.
2. **Bing Webmaster Tools & IndexNow (`https://www.bing.com/webmasters`):**
   - Import directly from Google Search Console or verify `https://krishnafreelance.tech/`.
   - Submit `https://krishnafreelance.tech/sitemap.xml`.
   - Your IndexNow key file is hosted at `https://krishnafreelance.tech/kf89a4c2e17b4d3f90a2b8c6e4d1f3a9.txt`. After deploying new pages, ping Bing & Copilot anytime with:
     ```bash
     pnpm run indexnow
     ```
3. **Google Business Profile (`https://business.google.com`):**
   - Set business name strictly to **Krishna Freelance** (Service-Area Business covering **Belagavi, Karnataka**).
   - Set exact matching phone `+91 81058 29199` and website `https://krishnafreelance.tech/web-developer-seo-belagavi/` (or `https://krishnafreelance.tech/`).
   - Primary categories: **Website Designer**, **Internet Marketing Service** / **SEO Consultant**.
   - Once verified, add your LinkedIn, YouTube, and GBP URLs to `sameAs` in `src/config/site.ts`.
