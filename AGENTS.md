# portfolio-v2 — Agent Guide

## Stack

- **Next.js 16** (React 19) with `reactCompiler: true` in next.config.ts
- **TypeScript** (strict, bundler moduleResolution)
- **Tailwind CSS v4** with `@tailwindcss/postcss` (no tailwind.config — all config in CSS via `@theme`)
- **shadcn/ui** (new-york style, RSC enabled) — components in `src/components/ui/`
- **Jotai** for client-side state (`src/lib/atoms.ts`)
- **Framer Motion** (`motion` package) — motion components in `src/components/MotionComps/`
- **React Hook Form + Zod** for contact form validation (`src/lib/schemas.ts`)
- **Nodemailer** (server action in `src/Hooks/email.ts`) for contact form submission

## Dev commands

| Command          | Action                                   |
| ---------------- | ---------------------------------------- |
| `bun run dev`    | Clean `.next` then start dev server      |
| `bun run build`  | Production build                         |
| `bun run start`  | Start production server                  |
| `bun run lint`   | ESLint only (no typecheck step)          |
| `bun run prod`   | Clean, build, then start production      |
| `bun run format` | Not configured — use `prettier` directly |

## Project structure

```
src/
  app/              # Next.js App Router (single page app)
  components/       # Client components
    Header/         # Sticky sidebar nav with active section tracking
    MotionComps/    # Framer Motion wrappers
    ui/             # shadcn/ui primitives
  Hooks/            # Server actions (email.ts — "use server")
  lib/              # Utilities, schemas, types, data, atoms, env config
```

## Important quirks

- **`dev` clears `.next` on every start** via `rimraf .next && next dev`. Expect a full re-build on each run.
- **No typecheck script** — `lint` only runs ESLint. To typecheck, run `npx tsc --noEmit`.
- **Email server action** lives in `src/Hooks/email.ts` (not `src/app/api/`). It uses `"use server"` directly and is imported normally from the client component (`import { sendEmail } from "@/Hooks/email"`).
- **Env vars** are read at runtime from `process.env` in `src/lib/env.ts`. Required vars: `SERVER_URL`, `NEXT_PUBLIC_URL`, `user` (Gmail), `pass` (Gmail app password), `DOMAIN_NAME`. There is **no `.env.example`** (`.env` is gitignored), so `env.ts` is the source of truth for var names; add any new var there.
- **Active-section tracking**: `AllSections.tsx` uses an `IntersectionObserver` to write the current section id to `activeIdAtom` (`src/lib/atoms.ts`); `Header/NavLinks.tsx` reads it to highlight the active nav link.
- **Site content** (experiences, projects, tech skills) lives in `src/lib/informations.ts`, not in the components. Edit content there.
- **Projects section is commented out** in `AllSections.tsx` (lines 180-207); the `projects` data still exists in `src/lib/informations.ts` and is ready to re-enable. `ProjectCard.tsx` exists but is currently unused.
- **Deployed on Netlify** (see README badge).
- **No testing setup** — no test runner configured.

## Code conventions

- **Prettier**: tabs, 4-space tab width, `bracketSameLine: true`, `singleAttributePerLine: true`, `prettier-plugin-tailwindcss` for class sorting.
- **Imports use `@/` path alias** (maps to `src/`).
- **`cn()` utility** from `src/lib/utils.ts` (clsx + tailwind-merge) for conditional class merging.
- **CSS variables** for theming in `globals.css` — `.dark` vars exist but the site is always dark (hardcoded gradient body in `layout.tsx`); `next-themes` is installed but has no provider.
- **shadcn/ui components** use the `@radix-ui/*` primitives (label, slot).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
