# Setup & Launch Guide

This project is pre-configured for **Krishna** in **Belagavi, Karnataka** (`+91 81058 29199`, `krishnavhosmani1911@gmail.com`) and built for local businesses, digital agencies, and e-commerce brands.

## 1. Finalize Brand Name & Live Domain

Right now, `src/config/site.ts` uses **`Krishna Digital`** as a clean personal-brand studio name. When you pick a final domain or brand name, update `src/config/site.ts` or create a `.env.local` file:

```env
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_BRAND_NAME=Krishna Digital
NEXT_PUBLIC_OWNER_NAME=Krishna
NEXT_PUBLIC_CITY=Belagavi
NEXT_PUBLIC_REGION=Karnataka
NEXT_PUBLIC_COUNTRY_CODE=IN
NEXT_PUBLIC_SERVICE_AREA=Belagavi, Karnataka · Agencies & E-Commerce Teams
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
RESEND_FROM_EMAIL=leads@yourdomain.com
```

## 2. Add Your 2–4 Real Past Projects

Open `src/data/case-studies.ts` and replace the 3 blueprint slots with your real projects:
- Set `isTemplate: false`
- Add real client/project scope, stack, and verified outcomes (avoid unverified percentage claims)

## 3. Post-Deploy Local SEO Checklist for Belagavi

1. Verify your live domain in **Google Search Console** and submit `https://yourdomain.com/sitemap.xml`.
2. Set up **Google Business Profile** and **Bing Places** in Belagavi, Karnataka using the exact same business name, phone (`+91 81058 29199`), and website URL configured in `src/config/site.ts`.
3. Add your GitHub and LinkedIn profile URLs to `sameAs` in `src/config/site.ts` so `Person` and `ProfessionalService` schema connect cleanly.
4. Share `/tools/growth-audit` directly with local Belagavi businesses and agencies on WhatsApp and LinkedIn to generate leads while Google rankings compound.
