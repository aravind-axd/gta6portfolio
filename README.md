# Grand Theft Auto VI — Leonida Portfolio & Showcase

An interactive, AAA-inspired concept portfolio and showcase website for **Grand Theft Auto VI**, set across the neon-drenched streets of **Vice City** and the **State of Leonida**.

> **Disclaimer:** This is a fan-made concept portfolio project built for design and frontend engineering demonstration purposes.

---

## Features

- **Hero Showcase (`HeroSection`)** — Full-bleed Vice City sunset key art, cinematic typography, release highlights, and quick navigation CTAs.
- **Interactive Navigation (`Navbar`)** — Sticky glassmorphic top bar with section links, a clickable **HEAT** wanted-level star cycler, and a **Pre-Order** modal trigger.
- **Protagonist Dossiers (`ProtagonistsSection`)** — Interactive switcher between **Lucia Caminos** and **Jason Duval** featuring status badges, quotes, attribute bars, and tactical highlights.
- **Leonida Territory Radar (`LeonidaMapSection`)** — Interactive 6-region map (`Vice City`, `Leonida Keys`, `Grassrivers`, `Port Gellhorn`, `Ambrosia`, `Mount Kalaga`) displaying coordinates, threat levels, climate conditions, heat index, and key landmarks.
- **Arsenal & RAGE 9 Tech (`ShowcaseSection`)** — Filterable showcase across `Street Vehicles`, `Marine & Air`, and `RAGE 9 Engine` capabilities with technical spec readouts.
- **Media Gallery & Lightbox (`GallerySection`)** — 4K-style capture cards with a click-to-inspect lightbox modal showing camera and location metadata.
- **Editions & Priority Reservation (`EditionsSection`, `ReserveModal`)** — Comparison of `Standard Edition`, `Vice Deluxe Edition`, and `Leonida Collector’s Box` with an interactive platform reservation modal.

---

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Linting:** Oxlint
- **Styling:** Custom CSS with Vice sunset & neon-noir design tokens (`Bebas Neue`, `Plus Jakarta Sans`, `JetBrains Mono`)

---

## Project Structure

```text
src/
├── assets/               # Custom Vice City & Leonida artwork
├── components/
│   ├── EditionsSection.tsx
│   ├── Footer.tsx
│   ├── GallerySection.tsx
│   ├── HeroSection.tsx
│   ├── LeonidaMapSection.tsx
│   ├── Navbar.tsx
│   ├── ProtagonistsSection.tsx
│   ├── ReserveModal.tsx
│   └── ShowcaseSection.tsx
├── data/
│   └── gtaData.ts        # Protagonist, district, vehicle/tech & edition data
├── App.tsx
├── App.css
└── index.css
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Run linter
npm run lint

# Build for production
npm run build
```
