# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev` — start the Next.js dev server on http://localhost:3000
- `npm run build` — production build
- `npm start` — serve the production build
- `npm run lint` — run ESLint (flat config in `eslint.config.mjs`, extends `next/core-web-vitals` and `next/typescript`)

There is no test runner configured.

## Stack

- Next.js **16.2.6** with the App Router (`app/` directory). Per `AGENTS.md`, this is a newer major than your training data — consult `node_modules/next/dist/docs/` (especially `01-app/`) before writing Next-specific code, and respect deprecation notices.
- React **19.2.4** / React DOM 19.
- Tailwind CSS **v4** via `@tailwindcss/postcss` (`postcss.config.mjs`). Global styles and Tailwind directives live in `app/globals.css`; there is no `tailwind.config.*` — v4 is CSS-first.
- TypeScript with `@/*` path alias mapped to the project root (`tsconfig.json`).

## Architecture

Minimal scaffold from `create-next-app`. The whole app currently lives in `app/`:
- `app/layout.tsx` — root layout, loads Geist/Geist Mono via `next/font/google` and imports `globals.css`.
- `app/page.tsx` — single landing page.
- `public/` — static assets served at the site root.
