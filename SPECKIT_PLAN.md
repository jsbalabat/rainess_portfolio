# SpecKit Plan: Rainess Katrina Alombro Portfolio (`trin_portfolio`)

> **Reviewed & revised with:** `ponytail` (full — YAGNI, native-first, zero bloat) and `diffwarden` (`--as-plan` — risk/security/grounding audit).

---

## 1. Specification (`spec.md`)

### Source Audit
- **Input:** `D:\Projects\trin_portfolio\Rainess Katrina Alombro, CePL _ Portfolio.html` (1.29 MB single file).
- **Content:** 7-section static paralegal portfolio (Hero + dual marquee ribbons, Credentials with `<dialog>` cert viewer, Education + 2 grad portraits, What I Do, Practice Areas, Experience, 16 Software & Tools, Remote Setup with live `Intl.DateTimeFormat` TZ converter + hardware table, Contact + Footer).
- **Issues in current HTML:**
  - 28 base64 images inlined (~1.29 MB single payload), including duplicate Clio/MyCase logos and 4 certificate JPEGs (~261 KB) eagerly bundled inside `<script>`.
  - 155 lines of iterative override CSS (`.nav`, `.grads`, `.gt`, `.ci`, `.ribbon`, `figure img` redefined 2–3×).
  - `res.innerHTML` used in timezone converter script.
  - Missing `<meta name="description">`, OpenGraph/Twitter tags, favicon, skip-to-content link; contains stray `<meta name="claude:search">`.

### Functional Requirements
- Preserve 100% of current copy, visual identity (dark/light purple glassmorphism, ribbons, floating island nav, scroll reveal), and interactive features (TZ converter, `<dialog>` certificate viewer with EF SET verify link).
- Single-source typed data file (`src/data/portfolio.ts`) so content edits never touch markup.
- Extracted, deduplicated, optimized images with lazy-loading for below-the-fold and on-demand loading for certificates.
- Automated static deployment to GitHub Pages via GitHub Actions.

### Non-Functional Requirements
- Initial HTML + CSS + JS payload < 150 KB (down from 1.29 MB).
- Zero client-side UI framework JS (0 KB React/Vue).
- Accessibility: semantic landmarks, skip link, keyboard-accessible `<dialog>`, `prefers-reduced-motion` honored, `aria-live="polite"` on TZ output.
- Security: no `innerHTML` sinks; `rel="noopener noreferrer"` on external links.

---

## 2. Architecture & Stack Plan (`plan.md`)

### Recommended Stack (Web Best Practices + Ponytail Cut)
| Layer | Choice | Rationale |
|---|---|---|
| Framework | **Astro 5 (Static SSG)** | Industry standard for static portfolios on GitHub Pages; 0 KB JS by default; built-in `astro:assets` WebP optimization. |
| Language | **TypeScript** (strict) | Typed content schema in `src/data/portfolio.ts`; zero runtime cost. |
| Styling | **Native CSS** (modular, CSS custom properties) | Preserves exact glassmorphic theme, radial glows, and keyframes without Tailwind rewrite churn. |
| Interactivity | **Vanilla JS (`<script>` islands)** | ~2 KB total for TZ converter (`Intl.DateTimeFormat`), native `<dialog>` viewer, and dynamic transitions (scroll-reactive ribbons/parallax, pointer-reactive glass card tilt/glare, sliding active nav pill, `@starting-style` modal animation, TZ cross-fade). |
| Deployment | **GitHub Actions → GitHub Pages** | Official `withastro/action` + `actions/deploy-pages`; zero manual builds. |

### Ponytail Cuts (Skipped Deliberately)
- **Skipped:** Next.js / React / shadcn/ui / Framer Motion → adds ~90+ KB JS runtime for 3 tiny DOM interactions. *Add only if the site becomes a dynamic web app.*
- **Skipped:** Tailwind CSS v4 → rewriting 160 lines of working custom glassmorphism/glow CSS adds config + churn for zero visual benefit. *Add only if owner prefers utility classes.*
- **Skipped:** CMS / MDX collections / i18n / theme-toggle backend → single-page portfolio; `src/data/portfolio.ts` + `prefers-color-scheme` cover it. *Add when blog/case-study pages exist.*
- **Skipped:** Playwright/Vitest test suites → one `astro check && astro build` + one tiny Node self-check for TZ math. *Add if interactive logic grows.*

### Target Directory Structure
```text
trin_portfolio/
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD
├── astro.config.mjs               # Static output + GitHub Pages site/base
├── package.json
├── tsconfig.json
├── public/
│   ├── favicon.svg
│   └── certs/                     # Lazy-loaded on <dialog> click (4 files)
├── src/
│   ├── assets/                    # Deduplicated portraits, grad photos, logos (astro:assets)
│   ├── data/portfolio.ts          # Single source of truth for all copy & items
│   ├── styles/
│   │   ├── tokens.css             # Theme variables (dark + light media query)
│   │   └── main.css               # Consolidated, deduplicated layout & motion CSS
│   ├── layouts/Layout.astro       # Head, SEO/OG meta, skip link, nav, footer
│   ├── components/
│   │   ├── Hero.astro
│   │   ├── Ribbon.astro
│   │   ├── Credentials.astro      # Includes <dialog> + on-demand cert loader
│   │   ├── Education.astro
│   │   ├── Services.astro         # What I Do + Practice Areas
│   │   ├── Experience.astro
│   │   ├── Software.astro
│   │   ├── RemoteSetup.astro      # Includes TZ converter + equipment table
│   │   └── Contact.astro
│   ├── scripts/
│   │   └── tz.ts                  # Pure TZ calculation helper (testable) + DOM wiring
│   └── pages/index.astro
└── scripts/
    └── check-tz.mjs               # Minimal Node self-check for TZ offset/DST math
```

---

## 3. Execution Tasks (`tasks.md`)

1. **T1 — Scaffold Astro project** in `D:\Projects\trin_portfolio` (`astro`, `typescript`, strict `tsconfig.json`, `astro.config.mjs` with `site: 'https://jsbalabat.github.io'` and `base: '/trin_portfolio'`).
2. **T2 — Asset extraction & deduplication:** Run a one-time extraction script on the original HTML to decode all 28 base64 images into `src/assets/` (deduping Clio & MyCase) and `public/certs/` (4 cert JPEGs). Verify zero missing images.
3. **T3 — Data & CSS consolidation:** Populate `src/data/portfolio.ts` with all verified copy; consolidate and deduplicate the 155 lines of CSS into `src/styles/tokens.css` and `src/styles/main.css`.
4. **T4 — Components & Layout:** Build `Layout.astro` (with SEO/OG tags, favicon, skip link, no `claude:search`) and the 9 section components using `astro:assets` `<Image />` with `loading="lazy"` below the fold.
5. **T5 — Safe Dynamic Vanilla Scripts (~2 KB, 0 deps):** Wire scroll-reactive ribbon/parallax motion, pointer-reactive glass card glare/tilt (`--mx/--my`), sliding active nav pill via `IntersectionObserver`, native `@starting-style` `<dialog>` cert viewer loading `/certs/*.jpg` on click, and `src/scripts/tz.ts` using safe DOM nodes (`textContent`, no `innerHTML`) with smooth output transition. All motion gated by `prefers-reduced-motion: no-preference`.
6. **T6 — Verification Gate:** Run `npx astro check`, `npm run build`, `node scripts/check-tz.mjs`, and visually verify built `dist/` via `npm run preview`.
7. **T7 — GitHub Pages Deploy:** Add `.github/workflows/deploy.yml`, initialize git repo, push to `github.com/jsbalabat/trin_portfolio` (NOT `marc-offshorly`; verify `gh auth status` is on `jsbalabat` before pushing).

---

## 4. Diffwarden Plan Review (`--as-plan`)

### Findings Addressed in Plan
- **[FIXED][P1] GitHub Pages base-path risk:** Project-site URLs (`<user>.github.io/trin_portfolio/`) break root-relative `/certs/...` paths unless `astro.config.mjs` sets `base` and links use `import.meta.env.BASE_URL`. → Baked into T1 & T5.
- **[FIXED][P1] `innerHTML` DOM sink:** Original TZ script builds HTML strings via `res.innerHTML`. → Replaced with `textContent` + `createElement('span')` in T5.
- **[FIXED][P1] 261 KB eager cert payload in `<script>`:** Original bundles all 4 cert JPEGs in JS memory on page load. → Moved to on-demand load on `<dialog>` open in T2 & T5.
- **[FIXED][P2] Duplicate assets & conflicting CSS overrides:** Clio/MyCase PNGs duplicated; multiple CSS blocks override earlier rules. → Deduplicated in T2 & T3.
- **[FIXED][P2] Missing SEO/a11y metadata & stray `claude:search` meta:** → Addressed in T4.

### Decisions Locked
- **Styling:** Native CSS (modular `tokens.css` + `main.css`).
- **Dynamic transitions:** Native CSS + tiny vanilla JS (~2 KB, 0 deps).
- **GitHub target:** `github.com/jsbalabat/trin_portfolio` → `https://jsbalabat.github.io/trin_portfolio/`.

```text
Head: n/a (checks: n/a — ready for implementation)
Status: ready
Level: 4/5
```
