# Credence Frontend

The Credence landing page and initial UI foundation, built with the Next.js App Router, TypeScript, and Material UI.

## Requirements

- Node.js 20.9 or newer
- npm

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Set `API_BASE_URL` and `NEXT_PUBLIC_SERVER_URL` to the Django service origin
(`/api/v1` included in the browser value). Locally the public browser base is
`http://localhost:8000/api/v1`; the backend must allow the frontend origin in
its CORS and CSRF trusted-origin settings.

## Commands

- `npm run dev` starts the local development server.
- `npm run build` creates an optimized production build.
- `npm start` serves a production build.
- `npm run lint` runs ESLint.

## Structure

- `src/app/page.tsx` contains the responsive Credence landing page and illustrative trust profile.
- `src/app/layout.tsx` defines document metadata and loads the locally bundled Manrope font.
- `src/app/Providers.tsx` installs the MUI theme and Next.js App Router cache provider.
- `src/theme/index.ts` is the central source for palette, typography, component defaults, and shared overrides.
- `public/` contains the supplied brand artwork and favicon files.

Use the central theme for reusable visual rules; use component `sx` props for page-specific layout and responsive composition.

See [docs/naming-conventions.md](docs/naming-conventions.md) for file and symbol naming rules applied across `src/`.

## Product Data

Workspace data uses the Django API through Axios and TanStack Query. Configure `NEXT_PUBLIC_SERVER_URL`, backend `FRONTEND_URL`, and matching backend CORS/CSRF origins before using signup or sign-in. Creator audience and reach are creator-reported values; connected platform handles do not represent provider authorization or live analytics. Landing-page trust scores and risk signals remain sample presentation data.

## Branding

The header/footer use `public/android-chrome-192x192.png`. Next metadata points browser and Apple touch icons to the supplied assets in `public/`.
