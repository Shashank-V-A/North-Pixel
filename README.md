# North Pixel

**Websites that drive growth.**

[northpixel.ink](https://northpixel.ink) · [Contact](https://northpixel.ink/contact)

North Pixel is a web design and development studio based in Bangalore. We build fast, modern websites for small and medium businesses across India. Our sites help businesses build trust, attract customers, and turn visitors into enquiries.

## Founders

**Shashank V A**  
Cofounder. Focuses on product, engineering, and digital growth. He builds websites and systems that businesses can actually use to get customers.

**Abhay M**  
Cofounder. Partners on client relationships and delivery. He makes sure every project stays clear, practical, and focused on results.

Together, North Pixel was started to close a simple gap. Local businesses deserve websites that look professional, load fast, and bring in leads, without enterprise budgets or confusing tech jargon.

## Mission

Help Indian SMEs show up online with confidence.

We believe a website should not be a digital brochure that sits unused. It should work like a quiet salesperson: available around the clock, easy to find on mobile, and clear about how to call, WhatsApp, or book.

**Our promise:** clear packages, honest timelines, and websites built for real businesses like salons, clinics, shops, studios, gyms, restaurants, and more.

## Who we serve

North Pixel is built for **small and medium businesses** that need a strong online presence but do not have an in house design or development team.

Typical clients include:

1. Local service businesses (salons, spas, clinics, gyms)
2. Retail and specialty shops
3. Restaurants, cafés, and food brands
4. Professional services and studios
5. Growing brands that need a redesign or a first website

If customers search for you on Google or Instagram and you want that attention to turn into calls and bookings, you are our audience.

## How North Pixel helps businesses

| Outcome | How we deliver it |
|--------|-------------------|
| **Look credible** | Custom design that matches your brand, not a generic template. |
| **Get found** | SEO ready structure, fast load times, and mobile first layouts. |
| **Convert visitors** | Clear CTAs, WhatsApp / call / form integrations, and simple enquiry paths. |
| **Stay online** | Optional maintenance plans for updates, backups, and small content changes. |
| **Stay in control** | Transparent pricing, defined scope, and a handover walkthrough after launch. |

### What we offer

1. Business websites and landing pages
2. Website redesigns
3. Ongoing maintenance
4. Google Business Profile setup
5. SEO ready development

Packages start from accessible starter pricing through to fully bespoke builds. See [Pricing](https://northpixel.ink/pricing) for current offers.

## Live site

| | |
|---|---|
| Website | [https://northpixel.ink](https://northpixel.ink) |
| Email | northpixelcreations@gmail.com |
| X | [@NorthPixel1806](https://x.com/NorthPixel1806) |
| Instagram | [@northpixel1806](https://instagram.com/northpixel1806) |

## This repository

This repo is the **North Pixel marketing website**, the public face of the studio (home, services, work, pricing, and contact).

### Tech stack

Next.js (App Router), TypeScript, React, Tailwind CSS, shadcn/ui, Framer Motion, React Hook Form, Zod, and Web3Forms.

### Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Yes (production) | Web3Forms key for the contact form |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public URL for SEO, sitemap, and Open Graph |

### Project structure

```
src/
├── app/              # Pages and routes
├── components/
│   ├── contact/      # Contact form
│   ├── home/         # Home page sections
│   ├── layout/       # Header, footer, chat agent
│   ├── pricing/      # Pricing components
│   ├── shared/       # Reusable UI blocks
│   └── ui/           # shadcn/ui primitives
└── lib/
    ├── data/         # Services, projects, pricing, FAQ
    ├── metadata.ts   # SEO helpers
    └── site-config.ts
```

### Customization

**Branding and links:** `src/lib/site-config.ts`  
**Services, projects, pricing, FAQ:** `src/lib/data/`  
**Colors and typography:** `src/app/globals.css`

### Deploy

Connected to Vercel via GitHub (`Shashank-V-A/North-Pixel`). Push to `main` to deploy production. Set the env vars above in the Vercel project settings.

Built in Bangalore. Serving businesses across India.
