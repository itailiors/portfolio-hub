# Portfolio Hub — Product Studio & Interactive Portfolio

Personal site, branded **Itai Lior // Software & Jazz**, with two jobs. **Products come first**: the homepage is the product hub; everything about the maker lives on `/about/`.

1. **Product ecosystem hub (B2C)** — users of The Woodshed (jazz practice web app), HeatReel (Chrome extension), PsychoScanner (React Native app), Idea5 (PWA) and the Unity games discover and cross-install the other products.
2. **Freelance / hiring funnel (B2B)** — shows founders and hiring managers end-to-end product ability, backed by Angor.io, eBay and full-stack work for a national governance body (keep that role in general language — no organization names or specifics).

## Stack

- **Astro 7** (static output) + **@astrojs/react** islands (React 19)
- **Tailwind CSS 4** via `@tailwindcss/vite` — no `tailwind.config`; design tokens live in `@theme` in `src/styles/global.css`
- TypeScript 6 (strict) — `@astrojs/check` does not support TS 7 yet, don't upgrade past `^6`
- Deploy target: **GitHub Pages** at https://itailiors.github.io/portfolio-hub/ via `.github/workflows/deploy.yml` (every push to `main` runs `npm ci && npm run build` and deploys `dist/`). GitHub Pages already serves `Access-Control-Allow-Origin: *`, so `/ecosystem.json` is fetchable from the extension and apps. `vercel.json` is kept only in case the site moves to Vercel.
- **Base path:** `astro.config.mjs` sets `site` + `base: "/portfolio-hub"`. Any root-relative URL rendered in markup (favicon, images, `/ecosystem.json`) must go through `withBase()` from `src/lib/url.ts`; `src/lib/products.ts` applies it to manifest `imageUrl`s. Moving to a custom domain = change `site`, set `base: "/"`, and update the URLs in `ecosystem.json` `creator` and `DEFAULT_MANIFEST_URL`.

## Commands

```bash
npm run dev       # http://localhost:4321/portfolio-hub/  (note the base path)
npm run check     # astro check — must be 0 errors / 0 warnings
npm run build     # astro check && astro build → dist/
npm run preview
npm run art       # regenerate the sketch illustrations in public/images/
```

## Key files

- `public/ecosystem.json` — the PUBLIC cross-promo manifest, fetched by external apps. `src/lib/products.ts` reads it (single source of truth) and `src/lib/skins.ts` holds per-product hub presentation. Hub copy comes from the manifest (`tagline`, `consumerDescription`, `platformLabel`, `story`).
- `src/data/profile.json` — all copy for the CV sections on `/about/`.
- `src/components/EcosystemDrawer.tsx` — the PORTABLE drop-in "More tools by me" drawer; changes must sync to the host apps (see `src/components/CLAUDE.md`).
- Pages live in `src/pages/` (hub, `products/[id]`, videos, archive, about, 404). The shared nav is `sections/Nav.astro`; pass `active` to highlight the current page.

## Where the details live

Nested `CLAUDE.md` files load automatically when you work in their folder; files in `docs/` must be read first.

- `src/styles/CLAUDE.md` — site styles (Poster · Workshop · Sketch), design tokens, per-style skins, slider and wipe, Poster design system
- `src/lib/CLAUDE.md` — YouTube channels & videos (`youtube.ts`, `VideoCard`, `ChannelCard`)
- `src/data/CLAUDE.md` — `profile.json` / CV fields
- `src/components/CLAUDE.md` — the portable `EcosystemDrawer` and its sync procedure to HeatReel / PsychoScanner
- **Before editing `public/ecosystem.json` or `src/types/ecosystem.ts`, read `docs/ecosystem-schema.md`.** Never rename or remove a shipped product `id`; production URLs live in three places that must stay in sync.
- **Before touching product images, `public/images/` or `scripts/art/`, read `docs/product-images.md`.**
- Don't put `CLAUDE.md` or notes in `public/` — everything there is deployed.

## Definition of done

- `npm run check` → 0 errors / 0 warnings (a Stop hook runs it automatically when `.astro`/`.ts`/`.tsx` files changed).
- UI changes, in the browser preview in all three styles: no horizontal scroll at 375px on every page; the slider switches styles by click, drag and arrow keys and the choice survives a reload with no flash.
- Before a deploy-affecting change: `npm run build` passes, its output has no root-relative `src`/`href` without the `/portfolio-hub` prefix, and after deploy `curl -I https://itailiors.github.io/portfolio-hub/ecosystem.json` shows `access-control-allow-origin: *`.
- Report what you verified. Never say "done" without the check passing.
