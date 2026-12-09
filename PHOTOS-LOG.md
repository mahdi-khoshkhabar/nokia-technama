# PHOTOS LOG — Fix round 2: real licensed photos for products & people

Date: 2026-12-09 · Source: Wikimedia Commons only · License verified from each file page's metadata (extmetadata) before download.
Rule applied: only CC0 / CC BY / CC BY-SA / public domain; no press/agency photos, no GSMArena/review-site images, no hotlinking (all files downloaded locally), no substitutes or AI images. Downloads are ~800–1280px on the long side (Commons thumbnail buckets), except the three 19th/early-20th-century portraits, where only small public-domain originals exist on Commons.
Registered in `src/data/products.ts` (`image`) and `src/data/people.ts` (`portrait`) using the existing `LicensedImage` structure (src, sourcePage, author, license, Persian alt, verifiedAt, width, height). Silhouette/placeholder fallback rendering is untouched.

## Products (19 total: 17 with photos — 15 new + 2 pre-existing — 2 NOT FOUND)

| Product | Local file | Author | License | Commons source page |
|---|---|---|---|---|
| Mobira Senator | — NOT FOUND — | | | |
| Mobira Cityman 900 | — NOT FOUND — | | | |
| Nokia 1011 (pre-existing, skipped) | remote Commons URL (unchanged) | Jkbw | CC BY 3.0 — https://creativecommons.org/licenses/by/3.0 | https://commons.wikimedia.org/wiki/File:Nokia_1011.jpg |
| Nokia 2110 | public/images/products/nokia-2110.jpg (1280×960) | Soulgangsters | CC BY-SA 4.0 — https://creativecommons.org/licenses/by-sa/4.0 | https://commons.wikimedia.org/wiki/File:Nokia_2110_.jpg |
| Nokia 9000 Communicator | public/images/products/nokia-9000-communicator.jpg (1280×853) | textlad | CC BY 2.0 — https://creativecommons.org/licenses/by/2.0 | https://commons.wikimedia.org/wiki/File:Nokia_Communicator_9000_Opened_01.jpg |
| Nokia 8110 | public/images/products/nokia-8110.jpg (960×1275) | Darekyl | CC BY 4.0 — https://creativecommons.org/licenses/by/4.0 | https://commons.wikimedia.org/wiki/File:Nokia_8110,_connected_to_a_network_in_2026.jpg |
| Nokia 5110 | public/images/products/nokia-5110.jpg (960×1280) | Beamish4 | CC BY-SA 4.0 — https://creativecommons.org/licenses/by-sa/4.0 | https://commons.wikimedia.org/wiki/File:Nokia_5110_-_Front.jpg |
| Nokia 3210 | public/images/products/nokia-3210.jpg (500×1229) | Michael Brandtner | Public domain | https://commons.wikimedia.org/wiki/File:Nokia_3210_3.jpg |
| Nokia 3310 (pre-existing, skipped) | remote Commons URL (unchanged) | Multicherry | CC BY-SA 4.0 — https://creativecommons.org/licenses/by-sa/4.0 | https://commons.wikimedia.org/wiki/File:Nokia_3310_grey_front_(tidied_and_enhanced).jpg |
| Nokia 1100 | public/images/products/nokia-1100.jpg (960×1280) | Georgy90 | CC BY-SA 3.0 — https://creativecommons.org/licenses/by-sa/3.0 | https://commons.wikimedia.org/wiki/File:Nokia_1100.JPG |
| Nokia 6600 | public/images/products/nokia-6600.jpg (960×1293) | Chrattac | Public domain | https://commons.wikimedia.org/wiki/File:Nokia_6600.jpg |
| Nokia N95 | public/images/products/nokia-n95.jpg (1280×1280) | Nokia65 | CC BY-SA 4.0 — https://creativecommons.org/licenses/by-sa/4.0 | https://commons.wikimedia.org/wiki/File:NokiaN95_SlideOpen.jpg |
| Nokia N900 | public/images/products/nokia-n900.jpg (1280×960) | Raimond Spekking | CC BY-SA 4.0 — https://creativecommons.org/licenses/by-sa/4.0 | https://commons.wikimedia.org/wiki/File:Nokia_N900,_type_RX-51-7969.jpg |
| Nokia N8 | public/images/products/nokia-n8.jpg (1280×1280) | Nokia65 | CC BY-SA 4.0 — https://creativecommons.org/licenses/by-sa/4.0 | https://commons.wikimedia.org/wiki/File:Nokia_N8_Blue_(Front).jpg |
| Nokia N9 | public/images/products/nokia-n9.jpg (960×1640) | Animist | CC BY-SA 3.0 — https://creativecommons.org/licenses/by-sa/3.0 | https://commons.wikimedia.org/wiki/File:Nokia_N9.jpg |
| Nokia Lumia 800 | public/images/products/nokia-lumia-800.jpg (1280×1461) | Petar Milošević | CC BY 4.0 — https://creativecommons.org/licenses/by/4.0 | https://commons.wikimedia.org/wiki/File:Nokia_Lumia_800_front.jpg |
| Nokia 808 PureView | public/images/products/nokia-808-pureview.jpg (1280×960) | FJM88NL | CC BY-SA 3.0 — https://creativecommons.org/licenses/by-sa/3.0 | https://commons.wikimedia.org/wiki/File:FJM88NL002.JPG |
| Nokia Lumia 1020 | public/images/products/nokia-lumia-1020.jpg (1280×720) | X-SHLIED | CC BY-SA 4.0 — https://creativecommons.org/licenses/by-sa/4.0 | https://commons.wikimedia.org/wiki/File:Nokia_Lumia_1020_Black.jpg |
| Nokia 3310 (2017) | public/images/products/nokia-3310-2017.jpg (960×1280) | Mezőőr | CC BY-SA 4.0 — https://creativecommons.org/licenses/by-sa/4.0 | https://commons.wikimedia.org/wiki/File:Nokia_3310_(2017).jpg |

Product notes:
- **Mobira Senator — NOT FOUND.** Commons has no still photograph of this model at all (its category is empty; the only Senator material is a CC BY 3.0 video, `File:HISTORY • MOBIRA NMT matkapuhelin 1981...webm`). The Wikipedia article has no image. Slot left unchanged (silhouette fallback).
- **Mobira Cityman 900 — NOT FOUND.** Commons holds photos of other Cityman variants only (150, 200, 300, 450, 5000, 2000) — different models, not substituted. The model's Wikipedia article carries only a museum group shot of many phones, not an individual photo of the 900. Slot left unchanged.
- **Nokia 808 PureView — filled, supersedes the round-1 rejection.** Round 1 rejected the low-res 536×469 front-and-back file over an unconfirmed license. The Commons category also contains three 3648×2736 photos by FJM88NL, verified CC BY-SA 3.0 on their file pages; FJM88NL002 (back view in hand, camera module clearly visible — matching the slot's selection note) was used instead.
- Variant discipline: 2110i / 8110i / 6600 Fold photos were deliberately avoided in favour of the exact base models.

## People (9 total: 8 with portraits, 1 NOT FOUND)

| Person | Local file | Author | License | Commons source page |
|---|---|---|---|---|
| Fredrik Idestam | public/images/people/fredrik-idestam.png (200×285) | Gösta Florman | Public domain | https://commons.wikimedia.org/wiki/File:Fredrik_Idestam.png |
| Leo Mechelin | public/images/people/leo-mechelin.png (225×300) | Unknown author | Public domain | https://commons.wikimedia.org/wiki/File:Leo_Mechelin_(cropped).png |
| Eduard Polón | public/images/people/eduard-polon.png (244×292) | Historian professori | CC BY-SA 3.0 — https://creativecommons.org/licenses/by-sa/3.0 | https://commons.wikimedia.org/wiki/File:Eduard_Polon_Siperiassa.png |
| Kari Kairamo | public/images/people/kari-kairamo.jpg (960×1318) | Kuvasiskot | CC BY 4.0 — https://creativecommons.org/licenses/by/4.0 | https://commons.wikimedia.org/wiki/File:Kari-Kairamo-1976.jpg |
| Jorma Ollila | public/images/people/jorma-ollila.jpg (960×1179) | Soppakanuuna | CC BY-SA 3.0 — https://creativecommons.org/licenses/by-sa/3.0 | https://commons.wikimedia.org/wiki/File:Jorma_Ollila_2013.jpg |
| Olli-Pekka Kallasvuo | public/images/people/olli-pekka-kallasvuo.jpg (960×1212) | Soppakanuuna | CC BY-SA 3.0 — https://creativecommons.org/licenses/by-sa/3.0 | https://commons.wikimedia.org/wiki/File:Olli-Pekka_Kallasvuo.jpg |
| Stephen Elop | public/images/people/stephen-elop.jpg (1280×1459) | Luca Sartoni | CC BY-SA 2.0 — https://creativecommons.org/licenses/by-sa/2.0 | https://commons.wikimedia.org/wiki/File:Stephen_Elop_faceshot.png |
| Risto Siilasmaa | public/images/people/risto-siilasmaa.jpg (960×1265) | Soppakanuuna | CC BY-SA 4.0 — https://creativecommons.org/licenses/by-sa/4.0 | https://commons.wikimedia.org/wiki/File:Risto_Siilasmaa.jpg |
| Justin Hotard | — NOT FOUND — | | | |

People notes:
- **Justin Hotard — NOT FOUND.** No photograph of him exists on Wikimedia Commons as of 2026-12-09 (he became CEO on 1 Apr 2025; only Nokia press photography exists, which is copyrighted and out of scope). Slot left unchanged.
- The three historical portraits (Idestam, Mechelin, Polón) are genuine period photographs, public domain / CC BY-SA 3.0 as listed, but exist on Commons only at low resolution (200–244px wide) — registered at their true dimensions; they will render softer than the modern portraits. Polón's is his 1916 Siberian-exile passport photo. A larger painted portrait of Polón by Eero Järnefelt (public domain) exists on Commons but was not used, since a real photograph of him exists.
- Stephen Elop's source file is a PNG faceshot; it was converted to JPEG locally for file size (2.1 MB → 190 KB) with no content change.

## Verification
- `npx tsc --noEmit` and `npx tsc --noEmit -p tsconfig.app.json`: both pass with no errors.
- Every downloaded image was visually inspected (contact sheets) and confirmed to depict the exact model/person named.
- No `npm run build` / vite build was run; `dist/` and git were not touched.

---

# Phase 2 — site-wide photo audit (2026-12-09)

Every page, section and data structure was audited for empty image slots, placeholders, or sections whose design supports a real photograph. Method: read all pages (`src/pages/*`), the scenes/games/chart components, and all data files; searched the codebase for every consumer of `LicensedImage` and every `image`/`portrait` field.

**Headline result: the site has exactly two designed photo slots — `Product.image` (ProductDetail) and `Person.portrait` (PersonDetail) — plus the `imageSlots.ts` registry that feeds them. All were already covered in phase 1 above (products 17/19, people 8/9, registry 5/6). No other designed photo slot exists anywhere in the site, so phase 2 added 0 photos.** Everything else that looks "without imagery" uses intentional non-photo visual design; forcing photographs into those places would require redesigning components (out of scope) or would actively break the design (e.g. a photo in the silhouette-guessing game). Per-section findings:

| Page / section | Imagery in the design | Phase-2 verdict |
|---|---|---|
| Home — hero (`HeroScene`) | Animated morph-shapes scene (parallel fix-round scope: hero) | LEFT EMPTY — no photo slot in design |
| Home — era cards | Text cards (year, title, link) | LEFT EMPTY — no image element in design |
| Chapter pages — pinned big-year hero | Typographic scroll scene (giant year numeral) | LEFT EMPTY — typography is the visual |
| Chapter — signature scenes (`SignalScene`, `PhoneWallScene`, `DualTimelineScene`, `NetworkGridScene`) | Generative/animated SVG scenes; PhoneWall uses stylised phone outlines + market-share counter | LEFT EMPTY — animated artwork by design, no photo frames |
| Chapter — «آدم‌های این فصل» / «گوشی‌های این فصل» cards | Text-only link cards to detail pages (where the photos live) | LEFT EMPTY — no image slot in card design |
| Chapter — quiz / Snake game | Interactive game components | LEFT EMPTY — not imagery slots |
| Watch — player area | Dashed placeholder for the *video itself* («مستند هنوز منتشر نشده است»); `videoUrl` is deliberately null until the documentary is published | LEFT EMPTY — a photo here would fake a video thumbnail; slot belongs to the future video embed |
| Watch — chapter list | Text rows with era accents | LEFT EMPTY — no image slot in design |
| Products list (`ProductCard`) | SVG phone silhouettes with tilt hover — the museum's stated aesthetic; the real photo is one click away on the detail page | LEFT EMPTY — silhouette is the design, not a missing photo |
| ProductDetail — photo toggle («عکس واقعی») | `LicensedImage` fed by `Product.image` | ✅ Covered in phase 1 (17/19; Senator & Cityman 900 not found) |
| People list | Timeline-bar data visualisation (tenure bars on a 160-year axis) | LEFT EMPTY — data-viz design, no portrait slot |
| PersonDetail — header portrait | `LicensedImage` fed by `Person.portrait` | ✅ Covered in phase 1 (8/9; Hotard not found) |
| Compare page | Side-by-side SVG silhouettes + spec table | LEFT EMPTY — silhouette comparison is the design |
| Games — `SilhouetteGame` | Guessing game whose mechanic *is* recognising silhouettes | LEFT EMPTY — a photo would defeat the game |
| Data page — charts + three-pivots infographic | Charts/infographic components (chart scope, excluded) | LEFT EMPTY — chart/icon spot, out of scope |
| Summary — vertical timeline | Typographic timeline with era dots | LEFT EMPTY — no image slot in design |
| Sources page | Reference list | LEFT EMPTY — no imagery in design |
| About page | TechNama logo component (logo scope) + text + correction form | LEFT EMPTY — no photo slot |
| `imageSlots.ts` registry (6 slots) | 3310 ✅, 1011 ✅, 808 PureView ✅ (phase 1), N95 ✅ (phase 1), 9000 Communicator ✅ (phase 1), Mobira Senator ❌ | 5/6 filled; Senator LEFT EMPTY — no freely-licensed photo exists (phase 1) |

Phase-2 counts: **0 new photos added, 0 new slots created, 17 sections audited and left empty by design (reasons above), 3 slots confirmed already filled by phase 1.** No code or data was changed in phase 2; verification re-run: `npx tsc --noEmit` passes.

# Hero photos — one real photo per hero stage (2026-12-09)

At the user's explicit request after phase 2, the home-page hero (`src/components/hero/HeroScene.tsx`) now carries one real photograph per era stage. This supersedes the phase-2 "hero LEFT EMPTY" line above: a photo frame was added to the stage composition (rounded frame above the year/label/description, the stage's line icon kept as a small badge on the photo's corner, a subtle bottom gradient so the small visible credit — author — license — stays readable). The pure-CSS 18s cycle, stage order, texts and counters are unchanged, and the reduced-motion static final stage (network) shows its photo too. All images are local files in `public/images/hero/`, referenced via `assetUrl()` (subpath-safe). Every license was verified on the Commons file page itself (license template / permission block + structured metadata) on 2026-12-09; each photo was visually inspected to confirm it genuinely depicts the stage's subject.

| Stage | Local file | Subject | Author | License | Commons source |
|---|---|---|---|---|---|
| paper (۱۸۶۵) | `public/images/hero/hero-paper.jpg` (1280×853) | The historic Nokia mill complex on Tehdassaari island by the Nokianvirta river, Nokia, Finland | kallerna | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Nokianvirta_1.jpg |
| rubber (۱۸۹۸) | `public/images/hero/hero-rubber.jpg` (1280×1921) | Rubber-glove making machine at the Finnish Rubber Works' Nokia factory, photographed 1933 (Finnish Heritage Agency collection) | Aarne Pietinen | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Kumihansikkaiden_valmistusta_Suomen_Gummitehdas_Oy_n_Nokian_tehtaalla_1933_(HK19620312-139).tif |
| cable (۱۹۱۲) | `public/images/hero/hero-cable.jpg` (1280×913) | The Finnish Cable Works (Finska Kabelfabriken A.B.) factory building, Helsinki, photographed 12 Aug 1921 — the company's name is visible on the façade | Artur Faltin | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Suomen_Kaapelitehdas_Oy_(Finska_Kabelfabriken_Ab)_1921_(HK8304-20.8).tif |
| signal (۱۹۹۱) | `public/images/hero/hero-signal.jpg` (1280×1929) | A Nokia DE21 GSM base station of Radiolinja — the network of the world's first GSM call — at the Elisa Telephone Museum, Helsinki; NOKIA / Radiolinja / GSM branding visible | Antti Leppänen | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Nokia_DE21_GSM_base_station_Elisa_Telephone_Museum.jpg |
| phone (۲۰۰۰) | `public/images/hero/hero-phone.jpg` (800×533) | An original blue Nokia 3310 at an angle on white — a different photograph from the product page's 3310 shot | Foxbeefly | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Nokia-3310.png |
| network (۲۰۲۵) | `public/images/hero/hero-network.jpg` (1280×960) | Sector antennas and radio units of a Vodafone 5G base-station site, Hattstedt, Germany | Fabian Horst | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:2019-07-21_-_Vodafone_5G_Standort_Hattstedt_-_5G_Sektor.jpg |

Counts: **6 of 6 stages photographed, 0 NOT FOUND.** Notes: the two portrait-orientation period/equipment shots (rubber, signal) use a tuned `object-position` so the framed landscape crop keeps the gloves / the NOKIA-GSM branding in view. The 3310 original is 800 px wide (the file's full resolution); at the frame's display size (~416 CSS px) it remains sharp. Verification: `npx tsc --noEmit` passes; no build was run and dist//git were not touched.
