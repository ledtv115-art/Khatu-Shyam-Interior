# KHATU SHYAM INTERIOR

Premium architectural interior design website built with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install --legacy-peer-deps
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To create a production build:

```bash
npm run build
npm start
```

## Easy Configuration

All business info, photography URLs, WhatsApp number, address, email, and social links live in one file:

- [`src/data/site.ts`](./src/data/site.ts)

Things you may want to customize before publishing:

1. **WhatsApp number**: Currently set to `917707886000` (matching `+91 77078 86000`).
2. **Social links**: Update `SITE.social.instagram` and `SITE.social.facebook`.
3. **Portfolio & gallery photos**: All 28 image URLs are unique high-resolution interior photographs sourced from Unsplash (`images.unsplash.com`). Replace them anytime with your own studio photography (and remove or update the `"Concept Demo"` badges in `PortfolioSection.tsx` when adding real completed projects).
4. **Email address**: Update `SITE.email` with your official studio email.
