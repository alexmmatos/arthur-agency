# Arthur — AI Engineering Studio

Institutional website for Arthur, an AI engineering studio (intelligent agents, MCP
integrations, AI automation and "vibe coding" productionization). Built with Next.js
App Router, TypeScript, Tailwind CSS v4, Framer Motion and `next-intl` for PT/EN
localization.

## Stack

- Next.js 16 (App Router, Turbopack)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- `next-intl` (locale routing under `/pt` and `/en`, default `pt`)

## Structure

- `src/app/[locale]/` — localized routes (`layout.tsx`, `page.tsx`).
- `src/components/` — `Header`, `Footer`, `LanguageSwitcher`, `SectionHeading`.
- `src/components/sections/` — one component per homepage section (Hero, WhatWeDo,
  McpSection, VibeCoding, CustomAI, HowWeWork, Stack, FinalCta, Contact).
- `src/i18n/` — `routing.ts`, `navigation.ts`, `request.ts` (next-intl config).
- `src/proxy.ts` — locale-detection middleware (Next.js 16 "proxy" convention).
- `messages/pt.json`, `messages/en.json` — all page copy, one namespace per section.
- `public/images/logo-mark.svg`, `logo-icon.svg` — brand mark, reused from Arthur MCP.

## Commands

```bash
npm install
npm run dev     # http://localhost:3000 (redirects to /pt)
npm run build
npm start
```

## Contact form

The contact section currently builds a `mailto:` link client-side
(`src/components/sections/Contact.tsx`) — no backend yet. Swap in a real
email service (e.g. Resend) via a Route Handler when ready.

## Content

Copy lives entirely in `messages/pt.json` / `messages/en.json`. Edit both files to
change text — there are no hardcoded strings in components.
