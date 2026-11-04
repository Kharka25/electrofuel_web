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
  app/                 routes, root layout, globals.css (design tokens)
  components/
    layout/            Header, Footer
    ui/                Button, Container, other primitives
  lib/                 utils (cn), site config
  hooks/  types/
public/images  public/icons
```

Design tokens live in `src/app/globals.css` as CSS variables mapped into Tailwind via `@theme`.
