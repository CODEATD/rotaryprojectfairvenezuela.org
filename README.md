# 1st Venezuela Project Fair 2027

Official landing page for the **1st Venezuela Project Fair**, co-hosted by **Rotary International Districts 4370 & 4380**.

- **Live Site:** [https://rotaryprojectfairvenezuela.org](https://rotaryprojectfairvenezuela.org)
- **Dates:** March 4–7, 2027 *(Main Fair Days: March 5 & 6)*
- **Official Venue & Host Hotel:** Sunsol Unik Luxury Hotel — Pampatar, Isla de Margarita, Venezuela
- **International Registration:** [Official Registration Form](https://forms.gle/RAtBPKRdZnspr1k46)

---

## Tech Stack

- **[Astro 5](https://astro.build/)** — Static site generation & optimized image pipeline (`astro:assets` WebP)
- **[Tailwind CSS v4](https://tailwindcss.com/)** — Utility-first styling via `@tailwindcss/vite`
- **[TypeScript](https://www.typescriptlang.org/)** — Type-safe i18n dictionary & external links configuration
- **[GSAP 3](https://gsap.com/)** — `SplitText` hero animations, `ScrollTrigger` reveals, 3D carousel ticker & button micro-interactions
- **[Leaflet](https://leafletjs.com/) + OpenStreetMap** — Interactive venue map with custom Rotary Wheel pin
- **[Remix Icon](https://remixicon.com/)** — Consistent monochrome iconography

---

## Key Features

- **Instant Bilingual Support (`EN | ES`)** — Zero-reload language switcher persisted in `localStorage`.
- **3D Panoramic Hero Carousel** — Cylindrical CSS 3D stage driven by GSAP with drag inertia and responsive geometry.
- **Official Host Hotel Section** — Curated WebP gallery (7 areas of Sunsol Unik Luxury Hotel), technical highlights, and an interactive Leaflet map with directions.
- **International Registration Flow** — Clear overview of all-inclusive packages (`$1,009` Single · `$770` Double · `$712` Triple), inclusions checklist, 3-step process, and direct CTA to the official international form.
- **Pre & Post Fair Destinations** — Optional extensions to Canaima National Park, Los Roques Archipelago, and Caracas & El Ávila.
- **FAQ & Updates Newsletter** — Accessible accordion and client-side validated subscription form.

---

## Project Structure

```text
├── public/
│   ├── img/                 # Static institutional logos (Rotary, End Polio Now)
│   └── video/               # Carousel media
├── scripts/
│   ├── deploy.ps1           # Automated build & SSH deployment script for cPanel
│   └── google-forms/        # Google Apps Script builders for registration forms
└── src/
    ├── assets/img/          # Optimized local images (carousel, hotel, tours)
    ├── components/          # Modular Astro sections & UI components
    ├── data/
    │   ├── i18n.ts          # EN / ES translations
    │   └── links.ts         # Centralized external URLs & hotel coordinates
    ├── layouts/
    │   └── MainLayout.astro # Base HTML, SEO/OpenGraph, language toggle & GSAP
    ├── pages/
    │   └── index.astro      # Main landing page
    └── styles/
        └── global.css       # Design tokens, hero & 3D carousel styles
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build static production bundle (dist/)
npm run build

# Preview production build locally
npm run preview
```

---

## Credits

Developed for **Rotary International Districts 4370 & 4380** by **Adolfo Torres** ([@codeatd](https://www.instagram.com/codeatd)).
