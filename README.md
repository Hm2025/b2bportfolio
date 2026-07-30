# Aruna Isah — MarketView Growth Lead Portfolio

A modern, single-page portfolio website built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**. Designed for a polished personal brand feel with smooth scroll-reveal animations via Framer Motion.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open http://localhost:3000
```

## Build for Production

```bash
npm run build
```

This outputs a static site to the `/dist` folder (configured via `output: 'export'` in `next.config.js`).

## Customization Checklist

Before deploying, update these placeholders:

### 1. Profile Photos
- **Hero section**: Replace the placeholder in `app/components/Hero.tsx` (lines 35–42)
- **About section**: Replace the placeholder in `app/components/About.tsx` (lines 24–29)
- Add your actual photo files to `/public/` and reference them with `/your-photo.jpg`

### 2. CV Download Link
- In `app/components/Contact.tsx` (line 28): replace `href="#"` with `href="/Aruna_Isah_CV.pdf"`
- Place your PDF in `/public/Aruna_Isah_CV.pdf`

### 3. LinkedIn URL
- In `app/components/Contact.tsx` (line 63): replace `href="#"` with your actual LinkedIn profile URL

### 4. Content Tweaks
- All copy is in the component files under `app/components/`. Feel free to edit any text, dates, or bullets directly.

## Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 14 | React framework with App Router |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Scroll-reveal animations |
| Lucide React | Clean line icons |

## Design Tokens

- **Primary**: Navy `#1F3864`
- **Accent**: Warm Gold `#C9A96E`
- **Background**: Cream `#FAFAF8`
- **Font**: Inter (Google Fonts)

## Sections

1. **Hero** — Full-screen intro with profile photo, name, tagline, role target, and contact buttons
2. **About** — Editorial bio with photo placeholder and skill tags
3. **Network I'd Leverage** — 3 cards: IITA, NAERLS, Distributor contacts
4. **Market Segments I'd Prioritize** — 4 priority cards with Nigeria/Kenya labels
5. **My First 90 Days** — Horizontal timeline (desktop) / vertical timeline (mobile)
6. **Experience** — Two detailed job cards with bullets
7. **Skills Strip** — Horizontal tag cloud on navy background
8. **Contact / Footer** — CV download, email, phone, LinkedIn

## License

Personal use only.
