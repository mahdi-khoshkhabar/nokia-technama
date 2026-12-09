# BUILD LOG — TechNama Nokia site (assembled from Infinall exports)

Project: ~/workspace/nokia-site — Vite + React + TS + Tailwind v4
Started: 2026-12-09

## File → stage mapping (input: ~/workspace/user/files/)

| File | Document |
|---|---|
| TechNama__2.md | Stage 1 — پژوهش، معماری محتوا و هویت بصری |
| TechNama__3.md | Stage 2 — اسکلت پروژه، سیستم حرکت و پوسته |
| TechNama__4.md | Stage 3 — محتوای روایی، تایم‌لاین تعاملی، همگام‌سازی با مستند |
| TechNama__5.md | Stage 4 — صحنه‌های سنگین امضایی |
| tilt-TechNama.md | Stage 5 — موزه محصولات (tilt) |
| TechNama__6.md | Stage 6 — بخش آدم‌ها |
| TechNama__7.md | Stage 7 — صفحه داده‌ها و نمودارها |
| TechNama__8.md | Stage 8 — کارایی، دسترس‌پذیری، سئو، منابع و تصاویر |
| TechNama__9.md | Stage 9 — لایه تعامل و سرگرمی |
| README-TechNama.md | Stage 10 — آماده‌سازی انتشار و تحویل نهایی |
| TechNama__1.md | FIX Group 1 — اصلاحات کد و رندر (latest state, overrides stages) |
| TechNama.md | FIX Group 2+3 — محتوای مستند با منبع + دارایی‌ها (latest state, overrides stages) |

Extraction: code blocks were pulled per document into ~/workspace/nokia-site-extract/<stage>/ with the doc heading path for each block. Stage-1 blocks carry no heading path; they self-identify via first-line `// path` comments (types.ts, sources.ts, timeline.ts, metrics.ts, index.css, digits.ts).

Precedence rule: later stage overrides earlier for the same file; fix documents override everything.

## Assembly decisions
- **types.ts** was merged by hand across stages 1/3/5/6/7 + fix1 (each stage re-declared it): stage-1 base, minus the v1 Person/Product/MetricSeries, plus stage-3 ChapterContent, fix1's final 14-member Silhouette union, stage-5 ProductMotion + Product v2, stage-6 Person v2 (PersonLink/PersonDecision/PersonQuote) + ImageLicense/LicensedImage, stage-7 MetricRenderer + MetricSeries v2. Later patches: LicensedImage gained optional width/height (stage 8); Product.image was widened from a small inline type to the full LicensedImage (stage-6/8 design intent — needed for the CC image metadata).
- **metrics.ts**: stage-7 version used (4 series: net-sales-1996-2001, market-share, finland-weight-2000, nokia-2025), superseding stage 1's.
- **Stylesheet location**: stage 2 put the global CSS at src/index.css, but stage 4's main.tsx imports './styles/index.css' — the file lives at src/styles/index.css. Stage-8 CSS additions (defer-render, focus rings, sr-only, --color-tn-muted-strong token) and stage-9's snakeBlink keyframes were appended into it.
- **Export corruption fixed**: the Infinall Markdown exports contain places where a bare `[1]` index expression was turned into a Markdown link, e.g. `compare[1](https://www.nokia.com/support/licensed-products/)`. All 5 occurrences fixed (Products.tsx toggleCompare + compare link, People.tsx ×3, Watch.tsx embed helper) back to plain index access. These were syntax errors in the exports themselves.
- **tsconfig**: the installed TypeScript removed `baseUrl`; dropped it and made the `@/*` path relative (`./src/*`). Vite alias in vite.config.ts unchanged.
- **Unused-symbol cleanups** (tsc noUnusedLocals, docs' own dead code): removed an unused gsap import (Chapter.tsx), unused toFa import (PersonDetail.tsx), unused useCallback import (EraProvider.tsx), unused Silhouette import (imageSlots.ts), three unused locals/params (HeroScene, ProductMotionScene, ConnectionGraph, DualTimelineScene ×2, Summary). No behavior change.
- **Sources.tsx**: the reveal ref was typed HTMLDivElement but attached to an `<ol>` — retyped to HTMLOListElement.
- **PhoneSilhouette.tsx**: `JSX.Element` → `ReactElement` (React 19 types no longer provide the global JSX namespace).
- **validate-data.ts** was assembled from fragments across stages 2/3/6/7/8/10 (base + video-times check + image-metadata check + metric-axis checks + priority-1 slot warnings + TODO gate).
- **site.ts**: siteUrl kept as the docs' own placeholder `https://nokia.technama.example` (consistent with Seo.tsx and index.html); videoUrl and videoDuration set to `null` — the video is unpublished and no grounded values exist; nothing was fabricated. The validator's stage-10 TODO gate passes with these placeholders.
- **NotFound page**: stage 10 promised one but no code exists anywhere in the docs — written by me in the site's own style (Button + Seo components).
- Pages Home/Chapter/Watch/NotFound are eager; Products/ProductDetail/People/PersonDetail/Data/Sources/Compare/About/Summary are lazy-loaded with Suspense + PageSkeleton (stage-8/9 pattern).
- Leftover Vite scaffold assets (src/assets/hero.png, react.svg, vite.svg) are unreferenced and not in dist; left in place.

## Completions applied (from build-completions-research.md + own verification, 2026-12-09)
- **Microsoft figure**: the withholding note is replaced everywhere. chapters.ts (separation chapter) now states the deal completed 25 Apr 2014 and «مبلغ معامله» = €5.44B total (€3.79B Devices & Services + €1.65B patent licence) with both official sources; timeline events microsoft-deal-announced-2013 (date 2013-09-03, confidence high) and microsoft-deal-closed-2014 (2014-04-25) carry the breakdown and sources. Registered sources: `nokia-release-2013-microsoft-deal` (SEC 6-K) and `microsoft-release-2013-nokia-deal` (Microsoft News, 2013-09-03).
- **People**: Ollila tenure 1992–2006 (+ chairman 1999–2012 note, wiki-ollila); Kallasvuo tenure 2006–2010, confidence medium (wiki-kallasvuo; his key-decisions openQuestion remains — no sourced decision text was written); Siilasmaa tenure 2012–2020 + one sourced decision (interim CEO during the deal completion), confidence medium; Elop burning-platform closing quote added («نوکیا، سکوی ما در حال سوختن است.» / "Nokia, our platform is burning.", source engadget-elop-memo-2011, medium); Hotard = President & CEO since 1 Apr 2025 succeeding Pekka Lundmark (nokia-release-2025-hotard), confidence medium.
  - ⚠️ Note: fix doc Group 2+3 block 000 still shows an Elop record whose openQuestions says the memo is "not quoted until a primary source is found". The research note's completion (quote via Engadget's full-text publication, authenticity multiply confirmed) was applied instead and NOT reverted; flagged here for the review pass.
- **Products**: products.ts rewritten with all 19 referenced records. N95 and N9 use the fix docs' final records. Lumia 800 upgraded to medium with verified GSMArena specs. The other 15 previously-unverified models were verified from GSMArena (1100, 2110, 3210, 5110, 6600, N8, N900, Lumia 1020, 8110, 808 PureView, 3310-2017) and Wikipedia (9000 Communicator, 1011, Mobira Cityman 900), each with its own registered source in sources.ts (31 sources total), confidence medium. Nokia 1100 deliberately has NO unitsSold — no reliable figure could be verified. The 3310 keeps its verified 126M (high).
- **CC images (priority-1 slots)**: 2 of 3 filled with full metadata in products.ts —
  - Nokia 3310: photo by Multicherry, CC BY-SA 4.0, 2704×4056, Commons file "Nokia 3310 grey front (tidied and enhanced).jpg".
  - Nokia 1011: photo by Jkbw, CC BY 3.0, 1160×3316, Commons file "Nokia 1011.jpg".
  - Nokia 808 PureView: LEFT EMPTY. The only usable Commons candidate (front-and-back view by Vlado.grv, 2012) is low-resolution (536×469) and its license could not be confirmed from the file page — not guessed. The validator still warns about this one slot; the museum shows the silhouette for it.
  - Priority-2/3 slots (N95, 9000 Communicator, Mobira Senator) remain empty as designed.
- **OG banner**: public/og/technama-banner.png produced at exactly 1200×630, recreating scripts/build-og-banner.html's canvas design (navy #0B1229, cyan #22C7EE glow, amber accent line, title «نوکیا: از کاغذ تا شبکه», TechNama wordmark + @TechNamaFA) rendered with PIL using the project's own Vazirmatn font (variable font instanced at weights 400/600/700/800/900; Latin subset for the handle). Visually verified. public/apple-touch-icon.png (180×180) rendered the same way from scripts/build-apple-touch-icon.html.

## Build result
- `npm run build` ✅ SUCCEEDS (2026-12-09): validate ✅ (23 events, 9 people, 19 products, all sourceIds resolve; one warning — the unfilled 808 image slot), sitemap ✅ (42 URLs), tsc -b ✅ clean, vite build ✅ (dist/ produced; main chunk 550 kB / 181 kB gzip — the docs' own code-splitting leaves GSAP + data in the main chunk; only a warning).
- Smoke test: `vite preview` serves /, /og/technama-banner.png and /sitemap.xml with HTTP 200.
- NOT published/deployed anywhere, per instructions.

## Fix round 2 — code (hero/chart/logo) (2026-12-09)

User review of the published site reported three code problems; fixed locally (photos are a separate parallel workstream — no product/people data or images touched here):

- **Hero (src/components/hero/HeroScene.tsx, src/styles/index.css; MorphShapes.tsx deleted)** — the old hero was a GSAP ScrollTrigger pinned timeline whose MorphSVG morphs and text swaps were set up in `useGSAP` with changing dependencies (`useScrollBudget` state changes after mount) and imperative `textContent` swaps inside tween callbacks; on reload (scroll restoration, late font load, timeline re-creation) the sequence could start mid-way or out of order. Replaced with a pure-CSS cycle: all six era stages are stacked in one grid cell and play via `@keyframes heroStage` (18s loop, 3s per stage, `animation-delay: calc(var(--hero-i) * 3s)`, fill-mode backwards, crossfade overlap) — timing lives entirely in CSS, so every fresh load plays identically from t=0 with no JS/hydration race. The morph blobs (multi-subpath shapes with holes and wavy outlines) were replaced by minimal stroke-only geometric icons, one per era (folded-corner sheet, tire rings, cable cross-section circles, radio arcs, phone outline, hexagon node), all in `var(--era-accent)`. Content unchanged: same stage years/labels/descriptions, H1, subtitle and CTAs. Reduced motion: React `reduced` renders only the final (network) stage statically, and a CSS `prefers-reduced-motion` fallback does the same pre-hydration. The hero is no longer pinned; the section is `min-h-screen` in normal flow.
- **Three-pivot infographic (src/components/data/ThreePivotsInfographic.tsx)** — was HTML divs whose `repeating-linear-gradient` hatch overlays painted across the state bands and their titles, with per-band rounded corners scalloping the boundaries and the 2013–16 pivot smearing over two bands plus the 2014–16 gap. Rebuilt the strip as a single SVG (viewBox 1000×112, `preserveAspectRatio="none"`): state bands are plain rects under one shared shade gradient; each pivot has its OWN pattern (`patternUnits="userSpaceOnUse"`, 9×9 tile, `patternTransform="rotate(45)"`, IDs namespaced with React `useId()` so they can never collide with other SVGs on the page) and its hatch layer is wrapped in a per-band `<clipPath>`, so a pattern can only paint inside its own band at any width — including the ~1.9%-wide 2013–16 band, which now reads as a clean hatched slice over the phones band + the intentional empty 2014–16 gap + network start. State titles moved to an HTML overlay layer above the SVG so no hatch crosses text. The GSAP entrance animation (grow from right) and all callouts/cards/labels below are unchanged; band/pivot targets are now `SVGGElement`s.
- **Logo (src/components/brand/TechNamaLogo.tsx, public/logo.svg, public/favicon.svg, public/apple-touch-icon.png)** — the reconstruction (filled cyan disc + amber ring + navy triangle) is replaced by the OFFICIAL mark from the channel profile artwork (`teknama-brand/teknama-profile-800x800.png`), measured from the source file: play triangle in bright cyan `#22D3EE`, thick dark-teal ring `#0F3E55` (r 28, stroke 6.3), thin bright-cyan outer ring (r 34.1, stroke 1.8), triangle `M23 22 L49.5 36 L23 50 Z` — all on transparency. `public/logo.svg` is now the mark alone (transparent, 72×72); `favicon.svg` is the same mark at 88% on the navy rounded square; `apple-touch-icon.png` (180×180) was re-rendered with PIL from the identical geometry on navy (visually verified against the profile image). `TechNamaLogo` keeps its API and the «تک‌نما» text wordmark + amber underline next to the mark; the `data-reconstructed` markers are gone. Header/Footer/About pick the fix up automatically via the component. This closes the "official logo vector" open item below (vector recreated faithfully from the official raster).

Verification: `npx tsc --noEmit` clean (root + app configs), oxlint 0 warnings/errors on touched files. Per instructions, no `npm run build` was run and dist/ was not touched — central build verification happens after the parallel photo work lands.

## Open items (for the publication step, not build blockers)
- Replace the placeholder domain `nokia.technama.example` in src/config/site.ts (and regenerated meta/sitemap) with the real domain.
- Set the real YouTube videoUrl and videoDuration in src/config/site.ts once the video is published (currently null by design; Watch page uses its placeholder state).
- Nokia 808 PureView CC image slot unfilled (license unverifiable + low-res candidate — see above).
- TechNama logo (public/logo.svg, components/brand/TechNamaLogo) is the fix docs' brand reconstruction — swap in the official vector when available.
- Kallasvuo key-decisions and a few people openQuestions remain open by design (no verified sourced text).
- Stage-4 guidance notes on per-scene will-change cleanup were only partially applied in the docs themselves (useReveal carries withWillChange; scenes rely on it) — noted, not a build issue.

## v6 follow-up — pivot label legibility (2026-12-09 evening)

- Live-site visual check of the v6 chart (data page): page loads, four solid state bands with no overlap, pivots in a separate row below, 1865 fully visible, 2013–16 one shared label, no yellow/blue cross. One remaining nit: the white pivot labels sit directly on the hatch stripes, so stripes cross the lettering (pivot 3 least legible).
- Fix: solid dark chip (`bg-black/70`, rounded, `px-1`) behind each pivot label in `src/components/data/ThreePivotsInfographic.tsx`. Build passes; `dist/` and `dist-pages/` synced; committed on main as 366b64d and prepared on gh-pages as e0d876c.
- NOT PUSHED: network egress to GitHub was blocked in the session that made the fix (`git push` / `ls-remote` fail with connection died). Push both branches from the main session: `git push origin main gh-pages`.
