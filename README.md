# Credence Frontend

The Credence landing page and initial UI foundation, built with the Next.js App Router, TypeScript, and Material UI.

## Requirements

- Node.js 20.9 or newer
- npm

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

- `npm run dev` starts the local development server.
- `npm run build` creates an optimized production build.
- `npm start` serves a production build.
- `npm run lint` runs ESLint.

## Structure

- `src/app/page.tsx` contains the responsive Credence landing page and illustrative trust profile.
- `src/app/layout.tsx` defines document metadata and loads the locally bundled Manrope font.
- `src/app/providers.tsx` installs the MUI theme and Next.js App Router cache provider.
- `src/theme.ts` is the central source for palette, typography, component defaults, and shared overrides.j
- `public/` contains the supplied brand artwork and favicon files.

Use the central theme for reusable visual rules; use component `sx` props for page-specific layout and responsive composition.

## Product Data

All business names, verification states, trust scores, and risk signals shown on the landing page are sample presentation data. No backend or external data provider is connected. The contact email `hello@credence.example` is a placeholder and must be replaced before launch.

## Branding

The header/footer use `public/android-chrome-192x192.png`. Next metadata points browser and Apple touch icons to the supplied assets in `public/`.
