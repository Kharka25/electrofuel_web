# Electrofuel Web

Next.js (App Router) + React 19 + TypeScript + Tailwind CSS v4.

Design: [Figma — Electrofuel](https://www.figma.com/design/2n4mnmXWChOS6GOsiONOFz/Electrofuel?node-id=29-3)

## Getting started

```bash
nvm use            # Node 20
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

## Scripts

| Script              | Purpose                   |
| ------------------- | ------------------------- |
| `npm run dev`       | Dev server (Turbopack)    |
| `npm run build`     | Production build          |
| `npm run lint`      | ESLint                    |
| `npm run typecheck` | TypeScript check          |
| `npm run format`    | Prettier (sorts Tailwind) |

## Structure

```
src/
  app/
    api/stations/          live availability (simulated)
    map/                   full-screen charge map
  components/
    home/                  homepage sections
    map/                   ChargeMap (sidebar + Leaflet map)
    layout/  ui/  brand/
  lib/
    charging/              sample station data
    site.ts  utils.ts
```

Design tokens live in `src/app/globals.css` as CSS variables mapped into Tailwind via `@theme`.

## Before launch

- Replace sample stations and simulated availability with the charging backend.
- Map tiles use OpenStreetMap's public servers, which are for light use only — switch to a keyed tile provider.
- Add real App Store / Google Play links in `src/components/ui/store-buttons.tsx`.
