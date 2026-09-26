# CLAUDE.md

Personal portfolio site for Anas Khouaja (software engineer).

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (`@import "tailwindcss"` in `app/globals.css`, no config file)
- Fonts via `next/font/google`, wired as CSS variables in `app/layout.tsx` with
  `.font-*` utility classes in `app/globals.css`

## Commands

- `npm run dev` — dev server
- `npm run build` — production build (also the typecheck)
- `npm run lint` — eslint

## Structure

- `lib/data.ts` — **single source of truth for all content**: profile, projects,
  skills, nav, and the variant list. Edit copy here, not in the pages.
- `app/page.tsx` — variant picker (temporary landing page).
- `app/1..5/page.tsx` — five complete design variants of the same portfolio
  (Signal, Terminal, Caravan, Blueprint, Aurora). Each is self-contained:
  navbar, hero, projects, about, contact, footer.
- `components/VariantSwitcher.tsx` — floating 1–5 switcher shown on every variant.
- `public/me.jpg` — portrait used across all variants (dark neon ring photo).

## The variant system

The five routes exist so a final design can be chosen. Once one is picked:
promote that variant to `app/page.tsx`, delete the other variant routes and the
switcher, and grow it into a multi-page site (dedicated project pages, contact
page) in that design language.

## Conventions

- Server components only so far — interactivity is CSS (keyframes live in
  `globals.css`, always wrapped in `prefers-reduced-motion: no-preference`).
- Each variant owns its palette as inline arbitrary Tailwind values; don't mix
  palettes across variants.
- Keep every variant's content identical — it all comes from `lib/data.ts`.

## Agent skills

Installed under `.claude/skills/` (copied from the DJ-tutor repo,
provenance in `skills-lock.json`):

- `frontend-design` — use for any new UI or visual redesign work
- `impeccable` — design critique/polish workflows
- `vercel-react-best-practices` — React/Next performance rules
- `setup-matt-pocock-skills` — one-time engineering-workflow setup (not yet run)
- `browser-testing-with-devtools` — browser-based QA
