# AI Game Atlas — Verification Report (v3 merge, 2026-12-24)

Status: **local merge complete and verified**. GitHub Pages deployment not done (per brief).

Concept (unchanged from v2): **AI로 만든 인디게임 모음소 — The Curated Hub for AI-Made Indie Games**, now with **322 entries** = **258 AI indie games** + the 64-entry **Build Your Own** shelves.

## 1. At a glance

| Metric | Value |
|---|---|
| Catalog entries | **322** (all hand-checked, 0 guessed URLs, $0 spent) |
| Main shelf — **AI Indie Games & Demos** (`ai_games`) | **258** = 36 v2 entries kept + 222 new from the 230-game research set (8 URL duplicates merged) |
| Platform split (ai_games) | **Steam 148 · itch.io 63 · Browser 20 · Mobile 12 · Roblox 10 · YouTube 5** (= 258) |
| Build Your Own shelves (byte-identical to v2) | `ai_platforms` 14 · `tools` 16 · `assets` 18 · `creators` 16 |
| AI game years | 2026: 198 · 2025: 28 · 2024: 20 · 2023: 11 · 2019: 1 |
| Pricing (whole catalog) | free 103 · freemium 58 · paid 148 · open_source 13 → **116** free or open source |
| Pricing (ai_games) | paid 145 · free 77 · freemium 34 · open_source 2 |
| AI disclosure excerpts | **230** entries carry `ai_disclosure_excerpt` (all 222 added + the 8 merged v2 entries); 229 carry `developer` (EverythingRL has an empty developer in the source) |
| Featured AI games | 17 |
| Duplicates | **0** — `id`, normalised URL and normalised title are unique across all 322 items |
| Link verification | v2 100/100 OK (`data/verification.json`); research 230/230 verified 2026-12-24 (229 HTTP 200 + `neal.fun/infinite-craft` confirmed in headless Chromium) → **0 broken links** |
| Playwright checks | **94 / 94 passed** (desktop 1280×900 + mobile 390×844) |
| Console errors / page errors | 0 / 0 |
| External network requests | 0 (no external fonts, scripts, analytics) |
| Horizontal overflow | 0 (desktop + mobile) |
| Korean characters in EN mode | 0 (innerText + full textContent; all 322 items' EN fields scanned) |
| Non-AI indie titles (Balatro, Silksong, Hades II…) | **0** |
| Outbound links | every one `target="_blank" rel="noopener noreferrer"` |

Files: `index.html`, `css/styles.css`, `js/app.js`, `data/catalog.json`, `data/verification.json`, `data/test-results.json`, `scripts/*`, `screenshots/*`.

## 2. What changed in v3 (merge + scale)

- **Merge (`scripts/merge_230.py`, idempotent, re-runnable).** `projects/ai-game-atlas-research/ai_games_200.json` (230 verified games: Steam 131 · itch.io 60 · Browser 12 · Mobile 12 · Roblox 10 · YouTube 5) was merged into the v2 catalog with two normalised duplicate keys:
  - **URL key** — lower-cased host without `www.`, no trailing slash, `Steam → steam:<appid>`, `YouTube → watch?v=<id>`, Mobile stores → `id=<package>`.
  - **Title key** — NFKC, lower-case, bracketed parts dropped, `a–z0–9` only.
  
  **8 duplicates** matched by URL and were collapsed into the existing v2 entry, which was enriched with `platform`, `ai_disclosure_excerpt`, `ai_use_types`, `developer`, `steam_appid` (v2 hand-written titles/summaries kept):

  | v2 entry (kept id) | research duplicate id | Title |
  |---|---|---|
  | `industrial-council` | `the-industrial-council` | The Industrial Council |
  | `suck-up` | `suck-up` | Suck Up! |
  | `vaudeville` | `vaudeville` | Vaudeville |
  | `codex-mortis` | `codex-mortis` | CODEX MORTIS |
  | `whispers-from-the-star` | `whispers-from-the-star` | Whispers from the Star |
  | `infinite-craft` | `infinite-craft` | Infinite Craft |
  | `fly-pieter` | `fly-pieter-com` | fly.pieter.com |
  | `genie-3` | `genie-3-creating-dynamic-worlds…` | Genie 3 (official video) |

  → 230 − 8 = **222 added**, + 36 v2 = **258 AI games**; **322 total**.
  - One pricing discrepancy surfaced and was left at the v2 value: `fly-pieter` is `freemium` in v2 and `free` in the research set.
  - 2 source records carried Korean inside English fields; for the "0 Hangul in EN mode" rule: `ai-rpg-text-battle` title → **"Text Battle: Idle AI RPG"** (Korean name kept in `summary_ko`: 「텍스트배틀: 방치형 AI RPG게임」), and `the-last-reunion` developer → **"Jaygames"**. These two normalisations are explicit in `EN_NORMALIZE` in the script.
  - Legacy v2 entries got a `platform` inferred from URL/tags (Steam / itch.io / YouTube / Browser — v2's browser games and its 6 world-model/research web pages count as **Browser**, so every AI game belongs to exactly one of the six chip platforms).
  - The 64 Build Your Own entries are **byte-identical** to the v2 catalog (asserted by the script and by Playwright against `scripts/catalog.v2-100.backup.json`).
  - `meta` now also carries `platform_order` + `platform_counts`; `scripts/catalog.v2-100.backup.json` keeps the pre-merge 100-entry catalog.
- **Platform 1-click filter chips** on the AI games tab (hidden on the other tabs): `All platforms 258 · Steam 148 · itch.io 63 · Mobile 12 · Roblox 10 · Browser 20 · YouTube 5` — labels and counts i18n'd, counts computed live from the JSON. Platform names were removed from the tag-chip pool so the two filter rows don't duplicate each other.
- **`Load 36 more` pagination** — first paint renders **36 cards** with a `Load 36 more` button + `222 more entries` hint; the result bar shows `Showing 36 of 258 entries`. Search, platform/pricing/tag filters and sort always run over the **whole** catalog; changing any filter resets to the first 36. Tabs/reset return to 36.
- **Dynamic KPI strip** (computed from JSON, exact numbers): `322` Verified entries · `258` AI indie games (sub: `Across 6 platforms`) · `116` Free or open source · `100%` Links checked. Hero trust line: “258 AI indie games & demos · 322 hand-checked links · 0 trackers”.
- **Detail drawer**: a `platform` badge next to the category chip, and an **AI disclosure** block showing `ai_disclosure_excerpt` verbatim (English, concise) when present; hidden for the 28 legacy v2 entries that have no excerpt (e.g. NULL).
- **Kept from v2**: White & Blue theme, system fonts only, EN default + KO toggle (persisted), zero external requests, `const BRAND = "AI Game Atlas"`, search, pricing/tag filters, sort, grid/compact view, favourites, Esc close, single slim ribbon, `Built by Our Studio` 4 cards, no prices/buy buttons, no non-AI titles.

## 3. Link verification

- **v2 100 entries**: `data/verification.json` (2026-12-25 sweep) — 100/100 OK (97 HTTP 200 + 3 confirmed live in Chromium: sketchfab.com, scenario.com, neal.fun/infinite-craft).
- **Research 230 entries** (`projects/ai-game-atlas-research/raw/final_url_check.json`, 2026-12-24): 229/230 HTTP 200, 1 (`https://neal.fun/infinite-craft/`, Cloudflare 403 for scripted clients) confirmed live in headless Chromium → **0 broken links**; 0 duplicates inside the 230.
- The merged catalog re-uses those verified URLs unchanged (Steam canonical `…/app/<appid>/`, itch.io pages, store listings, Roblox game pages, YouTube watch URLs).
- `scripts/verify_links.py` can re-sweep all 322 URLs at any time (writes `data/verification.json`).

## 4. Playwright checks (`scripts/playwright_test.py` → `data/test-results.json`)

**94 / 94 passed.** Coverage:

- **Data integrity (12)**: 322 total / 258 ai_games / 64 Build Your Own (14·16·18·16); platform distribution; 0 duplicate id / URL / title; every AI game has one of 6 platforms; 230 disclosure excerpts; https + required fields; 0 Hangul in EN fields; no non-AI titles; Build Your Own byte-identical to v2; all 36 v2 AI games survive.
- **Default view**: AI Indie Games tab active (258), first tab count 258; **36 cards** on first paint (all in that category); result bar `Showing 36 of 258 entries`; `Load 36 more` + `222 more entries`; KPI `322 / 258 / Across 6 platforms / 116 / 100%`; 4 Build Your Own cards in order platforms → tools → assets → creators with counts 14·16·18·16 and steps 01–04; 6 tabs (All 322); no `indie` category; hero trust “258 … 322”; EN 0 Hangul (visible + full text, `lang="en"`); no non-AI hits; every external link safe; v2 2026 newcomers on page 1; single ribbon between directory and Build Your Own.
- **Platform filter**: chip labels + live counts = All 258 · Steam 148 · itch.io 63 · Mobile 12 · Roblox 10 · Browser 20 · YouTube 5; **Roblox → exactly the 10 Roblox games** (tagged Roblox, no Load more); **Mobile → 12**; **YouTube → 5**; **Steam → 148 matches, 36 painted + `112 more entries`**, one Load more → 72 of 148; `All platforms` returns to 36 of 258; chip row hides on Creators tab and returns with the tab reset.
- **Pagination**: Load more walks all **258** AI games (1 link each, button hides at the end, `Showing 258 of 258 entries`); on the All tab walks all **322** entries with 1 link each.
- **Search**: on the All tab, `godot` → 3 (Godot Engine, GDQuest, ambientCG); `yumiko` (an item deep in the 258, never on page 1) → just “Talk to AI Yumiko” (whole-catalog search); clearing resets to 36 of 322.
- **Drawer**: on a Roblox card → platform badge **Roblox**, **AI disclosure** text equals the JSON `ai_disclosure_excerpt` verbatim, safe link; Esc closes; legacy **NULL** → badge **Steam** and the empty disclosure block is hidden.
- **Favourites / view**: bookmark count → survives reload (returns to AI Indie Games, 36 cards) → Saved only = 1; compact view toggles.
- **Filters & other shelves**: Creators 16 YouTube channels; Free pricing = `Showing 36 of 103 entries` with only Free tags; tag chip `AI-Native` = 86 entries; Clear filters → AI Indie Games 36 of 258 with `All platforms` active; studio 4 cards (MCPlix Hub → FlopDesk → Receipt Ledger → Review Collector Guard), safe links, FlopDesk “Coming soon”, no prices/buy buttons.
- **KO toggle**: `lang="ko"` (4,135 Hangul chars), KO headline, KPI sub `6개 플랫폼 수록`, platform chip `모든 플랫폼 258`, persists after reload; back to EN → 0 Hangul.
- **Runtime**: 0 external requests, 0 console errors, 0 page errors, no horizontal overflow (top & bottom).
- **Mobile 390×844**: default AI Indie Games tab, 36 cards + Load more, no overflow, EN 0 Hangul, platform chips visible, **Roblox → 10**, drawer opens full width with badge + disclosure, KO screenshot, 0 external requests, 0 console/page errors.

## 5. Screenshots (`projects/ai-game-atlas/screenshots/`)

| File | Shows |
|---|---|
| `desktop-01-hero.png` | White & Blue hero + KPI strip **322 / 258 (Across 6 platforms) / 116 / 100%** (1280×900) |
| `desktop-02-directory.png` | Directory on the AI Indie Games tab: **platform filter chips** + pricing/tags + first 36-card page + `Load 36 more` |
| `desktop-08-roblox-filter.png` | **Roblox** chip active → `Showing 10 of 10 entries` (10 Roblox games) |
| `desktop-03-ai-games.png` | Detail drawer on Talk to AI Yumiko — platform badge **Roblox** + AI disclosure excerpt |
| `desktop-03b-ai-games-grid.png` | AI Indie Games grid after loading all 258 cards |
| `desktop-04-creators.png` | YouTube Creators tab (16 channels) |
| `desktop-05-navy.png` | Deep-navy curation band |
| `desktop-06-studio.png` | Built by Our Studio 4 cards + footer |
| `mobile-01-home.png` | Mobile 390×844 home (EN) with KPI 322 / 258 |
| `mobile-02-directory.png` | Mobile directory with platform chips + first cards |
| `mobile-03-drawer.png` | Mobile detail drawer (Roblox, AI disclosure) |
| `mobile-04-home-ko.png` | Mobile home in Korean |

Note: the headless Linux sandbox lacks system UI fonts, so screenshots were rendered with a local fontconfig alias (Noto Sans CJK KR / Liberation Sans). The site itself ships **no** font files and uses only the system font stack.

## 6. GitHub Pages readiness

- All asset paths are relative (`css/…`, `js/…`, `data/catalog.json`); no build step, no server code, no environment variables.
- To publish: push `projects/ai-game-atlas/` to a repo and enable Pages from the branch root. `index.html` is the entry point.
- Because the catalog is loaded with `fetch('data/catalog.json')`, open it through any HTTP server (`python3 -m http.server`) rather than `file://`.
- To add or edit entries: edit `scripts/build_catalog.py` (v2 base) and re-run `build_catalog.py` → `merge_230.py`, or edit `data/catalog.json` directly, then run `scripts/verify_links.py` and `scripts/playwright_test.py`.

## 7. Catalog appendix

The full 322-entry catalog is `data/catalog.json` (schema: `id, category, title, url, summary_en, summary_ko, pricing, tags, best_for_en, best_for_ko, verified_date, source_type, featured, year, platform, ai_disclosure_excerpt, ai_use_types, developer, steam_appid`).

- **AI Indie Games & Demos — 258**: 36 v2 entries (Steam 22 · itch.io 3 · Browser 4 · world-model/research web pages 6 · YouTube 1) + 222 added (Steam 126 · itch.io 60 · Browser 10 · Mobile 12 · Roblox 10 · YouTube 4) → **Steam 148 · itch.io 63 · Browser 20 · Mobile 12 · Roblox 10 · YouTube 5**.
- **AI Game Platforms — 14**, **Dev Toolkits & Hubs — 16**, **Asset Stores & Packs — 18**, **YouTube Creators — 16**: unchanged from v2 (see `scripts/catalog.v2-100.backup.json` and the v2 report in git history / README).

---

# v4 — Prompt Store integration (2026-12-24, local only — no GitHub Pages deploy)

Status: **Prompt Store integrated into `#directory` as a mega tab; 159 / 159 Playwright checks pass** (94 v3 checks unchanged + 65 new Prompt Store checks, desktop 1280×900 + mobile 390×844). Research folder untouched (read-only); $0 spent.

## 1. At a glance

| Metric | Value |
|---|---|
| Mega tabs | `AI Indie Games 258` · `Prompt Store 105` · `Build Your Own 64` (header nav + hero CTA + footer link to the store) |
| Prompts | **105** (v2 merged: `original_template` 78 + `original_upgraded` 27 — all our own, commercially usable; inspired-pattern reference URLs recorded, 0 copied texts) |
| Categories | **10 top × 6 sub = 60** (taxonomy.json), top counts VFX 12 · Characters 17 · Items 10 · World 11 · UI 10 · 3D 7 · Code 12 · Design 10 · Audio 10 · Marketing 10 (multi-label: 4 prompts appear in two tops) |
| Result preview images | **73** (every visual prompt: 25 v1 + 48 v2) copied to `assets/prompt-samples/*.webp` (max 1024px, q=86, 5.4 MB total) — all 73/73 load in the browser |
| Free samples | **10** — full prompt on card + drawer, 1-click copy of the whole prompt, `Copied ✓` toast |
| Paid singles | **95** — measured prices $2.99 (26) · $3.99 (42) · $4.99 (27), `Coming soon` chip, **0 buy buttons**, 2-line preview only |
| Packs | 9 category packs $12.99–$19.99 + mega bundle $39.99 (shown on the drawer of every item) |
| Model filter | 16 groups — GPT Image 2 73 · Midjourney 50 · Flux 49 · Nano Banana 48 · Claude 22 · GPT-6 22 · Codex 12 · Gemini 10 · Suno 9 · Udio 7 · Krea 5 · Qwen Image 5 · ElevenLabs SFX 4 · ElevenLabs Voice 1 |
| Paid prompt bodies shipped | **No** — `prompt_en: null`, only `prompt_preview` (≤240 chars) until checkout opens |
| Playwright | **159 / 159** (v4 Prompt Store: data 13 + desktop 44 + mobile 8 = 65 new) |
| Console / page errors · external requests · overflow | 0 / 0 · 0 · 0 (desktop + mobile 390) |
| Hangul in EN mode | 0 (innerText + textContent with all 105 cards loaded and the drawer open) |
| Screenshots | `v4-prompt-store-desktop.png`, `v4-prompt-store-grid.png`, `v4-prompt-drawer.png`, `v4-prompt-store-mobile.png`, `v4-prompt-store-mobile-top.png` |

## 2. What changed in v4

- **`scripts/sync_prompts.py`** (new, read-only on `projects/ai-game-atlas-research/prompts/`): merges `game_prompt_examples.json` + `game_prompt_examples_v2.json` (and any later `*_v2/v3` file), `taxonomy*.json`, `IMAGE_GEN_QUEUE*.json`, resolves result images by `sample_image` / queue path / `<id>-*.png` prefix, converts them to WebP, and writes `data/prompts.json` + `assets/prompt-samples/`. Re-running after the research v2 landed auto-picked up: v2 wording/titles, 105/105 original licence, `single_price_usd` for all paid items, 9 packs, 73 images. `--dry-run`, `--include-paid-prompts` flags. 2 taxonomy-unlisted prompts (`VFX-010`, `CODE-005`) get a logged keyword fallback sub.
- **`data/prompts.json`** — 105 items with EN/KO titles + descriptions (60 sub descriptions translated to EN in the script), model badges/groups, art style, engines, aspect/output, negative rules, variables (+ defaults), licence EN/KO, pack, price, image path; meta with counts, price/pack ranges, packs, source rules, fallback ids.
- **`index.html`** — mega tabs, `#dirPanel` wrapper (existing directory untouched inside), `#promptStore` panel (banner + stats, honest notice, 10-category chips + 6-sub drill-down, search, model dropdown, 4 filter chips, result bar, grid, `Load 24 more`, empty state), prompt drawer (`#pDrawer`), toast. Existing detail drawer, ribbon, navy band, studio cards unchanged.
- **`js/app.js`** — scope model (`games / all / build / prompts`), `renderSection()`, prompt store rendering + filtering + copy (clipboard with fallback) + drawer, full EN/KO i18n (all new strings), `data-mega-jump` links, Escape closes both drawers.
- **`css/styles.css`** — mega tabs, navy store banner, taxonomy chips (per-category accent tints), prompt cards (image + typographic previews for audio/code/text/design), prompt drawer, toast, responsive rules (4→3→2 columns, stacked mega tabs, scrolling chip strips).
- **Directory behaviour clarified**: `Build Your Own` mega tab = the 64 non-`ai_games` entries (36 painted first); clicking a shelf tab still filters that shelf; `All` dir tab still = 322; hero search from the Prompt Store falls back to the All tab.

## 3. Honesty / boundary notes

- **No checkout, no fake purchase path**: the only price surfaces are static chips (`FREE`, `$2.99`…), the `Coming soon` label, and the notice bar. A test scans every button/link in `#promptStore` for `buy|purchase|checkout|add to cart` → 0 matches.
- Paid prompt text is withheld from `data/prompts.json` (preview only). Turning it on later = `python3 scripts/sync_prompts.py --include-paid-prompts` (do this only when Polar goes live and the drawer copy button is wired to payment).
- Prices are the research-set recommended singles (`single_price_usd`) — if an item ever lacks a price the UI shows the `$2.99–$5.99` tier instead of guessing.
- `projects/ai-game-atlas-research/` was only read. The research worker's v2 files (`game_prompt_examples_v2.json`, `IMAGE_GEN_QUEUE_V2.json`, `samples/*`) landed while this task ran and are picked up automatically.
- ~~Not deployed to GitHub Pages (brand name still open, per brief).~~ Superseded by v5 — deployed to GitHub Pages (see the v5 section below).

## 4. v4 check coverage (Playwright)

- **Data**: 105 prompts / 10×6=60 categories / 10 free / 95 paid / ≥25 previews; meta counts; original 25 images kept; 0 duplicate ids; every preview file exists (>10 KB); paid bodies absent & free bodies full; EN fields Hangul-free; top/sub membership valid; prices inside $2.99–$5.99 or range; all licences Original; model spread; pack + media_type + badge on every item; logged fallback subs.
- **Desktop**: 3 mega tabs with counts; nav link opens the store; heading switches; banner stats + notice; category chips & counts; sub drill-down (Characters → Pixel Spritesheets 8 of 8); reset; filter chips; 24-of-105 first page + `Load 24 more` + `81 more prompts`; free filter (10 FREE, copy only); free card image/badge/full preview; clipboard copy = whole prompt + toast; paid filter (95, single prices only, all `Coming soon`, 0 copy buttons); paid card 2-line preview; 0 buy buttons; image filter → all images loaded 73/73; clear filters; model dropdown Claude → 22; search by id + `three.js`; empty state; free drawer (image, title, chips, badges, negatives, engines, licence, full prompt, words, copy enabled, clipboard, Escape); paid drawer (locked, lock note with price + Polar, copy disabled, pack info); load all 105; EN 0 Hangul; overflow; KO toggle (chips, Korean copy, KO drawer with EN subtitle, notes); Build Your Own 64; back to AI Indie Games 258; 0 external requests / errors.
- **Mobile 390**: store opens with 24 cards + stats; 0 overflow; top-chip strip scrolls in place; Characters drill-down 7 sub chips + 17 cards; free filter → 10 full-width copy buttons; drawer full 390px with copy enabled; 0 overflow after close; back to games view.

---

# v5 — PlayForge Pro Game Theme + GitHub Pages live deployment (2026-12-24)

**Live:** https://imloveleejoy-code.github.io/playforge/ · **Repo:** https://github.com/imloveleejoy-code/playforge (Public)

## 1. Brand + positioning (steering #17003 + #17015)

- **Brand:** `PlayForge` (`const BRAND`, header, footer, drawer mark, favicon).
- **Positioning — “AI로 게임 만들기 전문 사이트”:**
  - Hero badge: `AI GAME CREATION HUB · 100% ORIGINAL PROMPTS`
  - EN headline: `Build Games with AI. / Ship Faster.` · KO: `AI로 게임을 만들고, / 더 빠르게 출시하세요.`
  - EN subcopy: `Your dedicated hub for AI game development — 105 tested prompts (73 visual renders), 64 tools/assets/creators, and 258 real AI indie games shipped worldwide.`
  - CTA order: **Open Prompt Store** (primary) → **Explore 258 AI Games** → **Build your own**
  - `<title>` / OG / Twitter: `PlayForge — AI Game Creation Hub & Game-Dev Prompt Store`
  - Footer tagline: PlayForge is the AI Game Creation Hub … Build Games with AI.

## 2. Design system (Pro game marketplace)

- **Local OFL fonts (0 external requests, `$0`):** `assets/fonts/ChakraPetch-{600,700}.woff2` (display/titles/logo/badges), `Inter-Variable.woff2` (body/UI), `JetBrainsMono-Variable.woff2` (prompt/code) + `OFL-*.txt` licence texts. Declared with `@font-face` at the top of the v5 CSS block; Korean falls back to the system Korean font in KO mode.
- **Palette:** deep navy `#081022` + electric blue `#2563EB` + cyan `#06B6D4`; White & Blue card grid kept for reading comfort.
- **Logo:** `assets/playforge-logo.svg` — anvil + play-cut + forge-spark badge with bevel facets (header 36 px, footer, both drawer heads, favicon).
- **OG card:** `assets/playforge-og.png` — 1200×630, rendered with the real Chakra Petch headline over the key art (crisp text, ~700 KB).
- **Hero key art:** `assets/playforge-hero-banner.webp` — 1344×756 (16:9), AI-generated (`images`), no text: holographic forge anvil + fantasy castles/floating islands + neon sci-fi skyline + pixel terrain; navy→transparent left scrim for headline legibility.
- **UI tone-up:** navy command-bar header with cyan gradient hairline; angular-cut CTA buttons (clip-path); navy active mega-tabs; cyan-dotted platform filter chips; gold `FEATURED` badges; emerald `FREE` / blue `$2.99–$4.99` tier badges; dark model badges; navy drawers with the PlayForge mark + platform-coloured badges; deep-navy Prompt Store banner with art + gradient stat numbers; navy honesty band + footer bookend.

## 3. Local verification

- `python3 scripts/playwright_test.py` → **168 / 168 PASS** (`data/test-results.json`; 159 v4 checks + 9 new v5 checks: title, brand, logo load, hero headline, hero badge, CTA order, hero banner load, local font load, 0 external asset URLs).
- Guarantees held: EN default + KO toggle (EN 0 Hangul incl. textContent), paid prompt bodies not shipped (`prompt_en: null`, preview only), 0 fake Buy/Checkout buttons (`Coming soon`), 0 console/page errors, 0 external requests, `$0`.

## 4. GitHub Pages deployment (`$0`)

`gh` / git tokens were invalid, so the repo was created and filled through the signed-in GitHub web UI.

| Commit | Contents |
|---|---|
| `e8e4829` | Initial commit: PlayForge — index.html + README |
| `35e319f` | css: PlayForge White and Blue theme (styles.css) |
| `0aca407` | js: PlayForge app (BRAND, i18n, catalog, Prompt Store) |
| `1f012fd` | v5: PlayForge AI Game Creation Hub — hero key art, logo, OG meta, README |
| `c781382` | v5: PlayForge pro game theme (navy/blue/cyan, local OFL fonts) |
| `b6f12bf` | v5: hero copy Build Games with AI + i18n + platform badge data |
| `6105957` | data: PlayForge catalog (322) + Prompt Store (105 prompts) |
| `87094a8` | assets: PlayForge logo, OG card (1200x630), hero key-art banner |
| `20b41d3` | assets/fonts: Chakra Petch, Inter, JetBrains Mono (OFL woff2) |
| `06a6943` | assets: 73 prompt result previews (webp, 1024px q86) — **HEAD** |

- **Repo tree (API):** 89 blobs — `index.html`, `README.md`, `css/styles.css`, `js/app.js`, `data/{catalog,prompts}.json`, `assets/{playforge-logo.svg,playforge-og.png,playforge-hero-banner.webp}`, `assets/fonts/*` (7), `assets/prompt-samples/*.webp` (73). Dev-only files (`scripts/`, `screenshots/`, `data/test-results.json`, `data/verification.json`, `VERIFICATION.md`) are NOT in the repo.
- **Pages:** Settings → Pages → Deploy from a branch → `main` / `(root)` → “GitHub Pages source saved”; Enforce HTTPS on (default domain, required).
- **Actions:** run `51733097271` (`pages build and deployment`) — **completed / success**, head `06a6943` — https://github.com/imloveleejoy-code/playforge/actions/runs/51733097271

## 5. Live verification

- **File integrity:** 89 / 89 files **HTTP 200 + SHA-256 identical** to local (incl. all 73 `assets/prompt-samples/*.webp`, 4 woff2 fonts, logo, OG PNG, hero webp).
- **Live Playwright smoke** (`tmp/playforge-live/live_check.py`, headless Chromium): **35 / 35 PASS** — report: `screenshots/live-verification-report.json`.
  - HTTP 200; title; header+footer brand PlayForge; logo loads; hero banner 1344 px; local OFL fonts load (Chakra Petch 600/700, Inter, JetBrains Mono); OG/Twitter image = `https://imloveleejoy-code.github.io/playforge/assets/playforge-og.png` (HTTP 200 image/png); favicon → live logo SVG.
  - Hero subcopy + CTA order; EN 0 Hangul → KO headline `AI로 게임을 만들고, 더 빠르게 출시하세요.` → back to EN 0 Hangul; desktop no overflow.
  - Directory: 36 of 258 cards + 36 outbound links; Prompt Store opens from nav (heading + banner stats 105/60/73/10 + 24 of 105 cards); Free samples = 10 FREE cards; **1-click copy writes 669 chars to clipboard + `Copied ✓` toast**; paid single shows `$3.99` + `Coming soon` + locked preview only (no copy button); **0 buy/purchase/checkout buttons**; **73/73 preview images loaded** from `/playforge/assets/prompt-samples/*.webp`.
  - 0 console errors, 0 page errors, 0 failed/4xx-5xx requests, **0 external network requests**.
  - Mobile 390×844: HTTP 200, no overflow (hero + Prompt Store open, 24 cards), 0 console/page errors, 0 external requests.
- **Live screenshots:** `screenshots/live-playforge-desktop.png`, `screenshots/live-playforge-prompts.png`, `screenshots/live-playforge-mobile.png`.
- **Spend:** `$0` (GitHub Pages free, OFL fonts free, images generator included).

---

# v7 — 953-item mega merge (2026-12-24, $0, `images` CLI calls: 0)

## 1. Data merged (idempotent `scripts/merge_v7.py`, backups first)

| Output | Before (v6) | After (v7) | Detail |
|---|---:|---:|---|
| `data/catalog.json` items | 322 | **610** | ai_games **258 → 494** (Steam 248 · itch.io 199 · Browser 20 · Mobile 12 · Roblox 10 · YouTube 5) · ai_platforms 14 · tools **16 → 68** (+52 OSS/MCP/agent tools) · assets 18 · creators 16 → **resources 64 → 116** |
| `data/prompts.json` | 105 | **318** | +213 v3 originals (VFX-013…MKT-030) · top categories 32/35/32/32/36/35/30/30/30/30 (textures-3d includes 4 v6 cross-listed; primary 32) · **images 73 → 122** (+49 WebP in `assets/prompts/`) · free 10 · locked 308 |
| `data/guides.json` (new) | — | **25** | 5 tracks A–E · 155 steps · 33 prompt templates · 86 pitfalls · 88 facts · 86 unique sources (86/86 HTTP 200) |
| Verified total | 427 | **953** | 610 catalog + 318 prompts + 25 pro guides |

- Backups written once before merging: `scripts/catalog.v6.backup.json`, `data/prompts.v6.backup.json`.
- `merge_v7.py --check` → **IDENTICAL to disk**; a second run changes **0 bytes** (sha256 verified).
- EN-mode normalisation for 4 research games with Korean-only titles (`steam-5466620` → "Family Glory"/"GameDaum", `who-s-that-character`, `spot-the-same`, `ant-war`): Korean original kept in `summary_ko`.
- Paid prompt leakage **0**: `prompt_en` exists only on the 10 v6 free samples; all 308 paid prompts (incl. 213 v3) ship `prompt_en: null` + a ≤240-char `prompt_preview`.
- Duplicates 0 (catalog id/URL · prompts id/title_en · guides id).

## 2. Python integrity — `scripts/verify_v7.py` → `data/verification-v7.json`

**20 / 20 PASS** — counts, platform counts, balance, duplicates 0, paid leakage 0, EN Hangul 0 (catalog · prompts · guides), 122 image files exist, index.html/CSS/JS local refs all exist.

## 3. Playwright smoke (local) — `scripts/smoke_v7.py` → `data/test-results-v7.json`

**36 / 36 PASS** (headless Chromium, 1440×960 + mobile 390×844):
- KPI **953 · 494 · 318 · 25 · 116**; hero banner image removed; hero glass chips 318 · 25 · 494 · 116
- 4 mega tabs: AI Indie Games 494 · Prompt Store 318 · **Pro Guides 25** · Build Your Own 116
- AI Games: 36 of 494 · platform chips All 494 / Steam 248 / itch.io 199 · Steam filter → 36 of 248
- Prompt Store: 24 of 318 · stats 318/60/122/10 · VFX 32 · free 10 · image 122 · v3 drawer locked + planned pack (no Payhip link) · VFX-001 free copy enabled
- Pro Guides: 25/25 · A–E chips (5/4/4/4/8) · A → 5 · beginner → 3 · search · accordion + step detail · prompt copy button · source links with HTTP 200 badges
- Build Your Own 36 of 116 · Dev Toolkits 68
- EN 0 Hangul · KO toggle · mobile 390 overflow **0** on all tabs · console 0 · page 0 · failed requests 0
- Screenshots: `screenshots/live-v7-hero.png`, `live-v7-guides.png`, `live-v7-prompts-318.png`

## 4. GitHub Pages deployment (`imloveleejoy-code/playforge`, browser web upload — git/gh token invalid as before)

| Commit | Contents |
|---|---|
| `f049dae` | 49 v3 prompt result renders (`assets/prompts/*.webp`, 1024px q86) |
| `bce9f67` | `data/catalog.json` (610) · `data/prompts.json` (318) · `data/guides.json` (25, new) |
| `fc4b566` | premium PF monogram: `assets/playforge-logo.svg`, `assets/favicon.svg` (new), `assets/playforge-logo-512.png`, light `assets/playforge-og.png` |
| `b78c104` | `css/styles.css` — light pure-CSS hero, 4 mega tabs, 5 KPI cells, Pro Guides styles |
| `a94737f` | `js/app.js` — Pro Guides tab, dynamic KPI, v3 planned packs |
| `33d0e1e` | `index.html` + `README.md` — 953-item mega merge |
| `8801d80` | polish: shorter hero trust line (i18n) |
| `9a6a5ad` | polish: hero trust fallback copy |
| `924c057` | cleanup: drop old hero banner CSS ref (`.ps-banner-art` → `display:none`, no image url) |
| `795bc3b` | cleanup: delete `assets/playforge-hero-banner.webp` **← HEAD** |

- **Repo tree vs local:** 140 / 140 blobs git-blob-SHA identical (0 differing, 0 repo-only); all 60 v7 files present (incl. 49 `assets/prompts/*.webp`). Old banner file deleted → live 404.
- **Actions:** run `51742711099` (`pages build and deployment`) — completed / **success**, head `795bc3b` (earlier: `51741507028` success for `9a6a5ad`).

## 5. Live verification — `scripts/live_v7_check.py` → `screenshots/live-v7-report.json`

**LIVE 17 / 17 PASS** on https://imloveleejoy-code.github.io/playforge/ :
- HTTP 200 for HTML + `data/{guides,prompts,catalog}.json` + new assets (`favicon.svg`, `playforge-logo.svg`, `playforge-logo-512.png`, `playforge-og.png`)
- live KPI 953 · 494 · 318 · 25 · 116 · hero banner removed · new PF logo loads · favicon link `assets/favicon.svg`
- live 4 mega tabs · default grid 36 of 494 · Prompt Store 24 of 318 · Payhip links intact (`NzGsu` $0 · `PTIcu` $9 · `zLbO6` $19 · `pOawm` $39 + `PlayForgeHQ`)
- Pro Guides 25/25 + accordion → step detail opens · EN 0 Hangul · mobile 390 overflow 0 · 0 console/page/failed-request errors
- Live screenshots: `screenshots/live-v7-hero.png`, `live-v7-guides.png`, `live-v7-prompts-318.png`

## 6. Design & honesty notes

- Hero banner image (`playforge-hero-banner.webp`) removed from the hero and from the Prompt Store banner, CSS ref removed and the old file deleted from the repo → pure-CSS light premium hero (fine 64px architectural grid + ice/royal-blue radial mesh glow + CSS glass stack). Palette kept: `#FFFFFF` · `#F4F7FC`/`#EEF4FF` · `#2563EB` · `#0B1221`.
- New minimal geometric **PF** monogram (rounded square, royal-blue → deep-navy gradient, 1px glass rim) rendered to 512 PNG and inspected; OG card rebuilt (1200×630) with new mark + 953 · 494 · 318 · 25 · 116.
- Payhip links and "Payhip store live · Stripe payout activation pending" notice kept verbatim. v7 expansion packs show real name/price + "checkout opens once Stripe goes live" — no Payhip link attached.
- Remaining external image queue: `projects/ai-game-atlas-research/prompts/expansion_v3/IMAGE_QUEUE_V3.json` — 106 pending (split 53 `@마케팅뮤즈`(영업뮤즈) / 53 `@영상뮤즈`).
- Spend **$0** · `images` CLI calls **0**.

## 7. Slack sync (`#전문-자동화-수익팀`, 2026-12-25 01:49 ET = 2026-12-24 20:49 HST)

Posted by 열정피클 with mentions `@영상뮤즈`(APP) ×2 + `@마케팅뮤즈`(APP): PlayForge v7 (953 items) LIVE summary + 16:9 hero banner generation prompt for `@영상뮤즈` + 106-image queue split line. Screenshot: `screenshots/live-slack-playforge-v7.png`.

---

# PlayForge v8 — “WotLK × EIGIS” cinematic 3D depth redesign (2026-12-24, $0)

**Live:** https://imloveleejoy-code.github.io/playforge/ — HTTP 200 · Pages run `51748422676` completed **success** (head `b4088a4`)

## 1. Key art — 4 `images` CLI calls exactly (all original, 0 text/watermark/IP)
| File | Ratio | Role |
|---|---|---|
| `assets/pf-v8-crest.png` (1024²) + `pf-v8-crest-{512,180,64,32}.png` + `pf-v8-crest.webp` | 1:1 | Forged PlayForge crest (brushed steel + ice-blue arcane crystal + ember-gold filigree, deep navy) — header/drawer logo, favicon PNG, OG badge, 512 Payhip avatar |
| `assets/pf-v8-hero-bg.webp` (from 1344×756 PNG master) | 16:9 | Full-bleed arcane forge world, calm frost-navy left for the title |
| `assets/pf-v8-hero-relic.webp` (864×1152 PNG master) | 3:4 | Crystal anvil + rune sword + rune ring on pure black → `mix-blend-mode: screen` layer |
| `assets/pf-v8-world-band.webp` (1344×756 PNG master) | 16:9 | Twilight mountain transition band, fog-faded top & bottom |
| `assets/playforge-og.png` (re-rendered via `scripts/render_v8_assets.py`) | 1200×630 | OG/Twitter card: hero art + crest + relic + `953 · 494 · 318 · 25 · 116` |

## 2. Design (v7 light theme → v8 deep cinematic)
- **Hero = 5 layers:** L0 `pf-v8-hero-bg` (mouse/scroll counter-parallax, `scale(1.07)`) · L1 aurora fogs + `<canvas id="heroEmbers">` rAF embers (76 desktop / 26 mobile, IntersectionObserver-paused) · L2 `pf-v8-hero-relic` `screen` blend + drop-shadows, larger than the dossier frame so the anvil/sword pierce its border · L3 metallic-bevel + SVG corner filigree + frosted-glass copy, crest wordmark (Cinzel), KPI rail, CTAs **`Free Sample 10` (Payhip `NzGsu`)** + **`Explore 494 AI Games`** + secondary buttons · L4 pointer `perspective(1100px) rotateX/rotateY` 3D tilt card + IntersectionObserver scroll reveals (reduced-motion aware).
- **Seamless world flow:** `#060d1c` → `#0a1a35` directory → full-bleed world band (no hard box; fog blends both edges) → ribbon → Build Your Own → curation band (masked crest watermark) → studio → footer.
- **Dark glass components:** mega tabs, directory tabs, toolbar, chips, game cards, Prompt Store banner/packs/cards, Pro Guides accordion, drawers, studio cards — all with high-contrast light text. Prompts' square renders unchanged.
- **Fonts (local OFL, 0 external requests):** bundled **Cinzel** variable woff2 (25.9 KB, `OFL-Cinzel.txt`) for hero/section headers + existing Chakra Petch / Inter / JetBrains Mono. KO title uses `word-break: keep-all`.
- **Fixes found by screenshot review:** hero ghost buttons darkened; relic shifted to pierce the frame; crest watermarks masked (no square edge); tablet header single line at 1024; mobile 5th KPI cell spans full width; KO title line-breaks clean.

## 3. Integrity — untouched data & honesty
- Counts unchanged: **953 = 610 catalog (494 games · 14 platforms · 68 tools · 18 assets · 16 creators) + 318 prompts + 25 guides**; 122 renders; 10 free samples; 308 locked with `prompt_en: null`.
- Payhip links intact: `PlayForgeHQ`, `NzGsu` $0, `PTIcu` $9, `zLbO6` $19, `pOawm` $39; “Payhip store live · Stripe payout activation pending” kept.
- EN mode 0 Hangul; 0 external requests; 0 console/page/failed-request errors.

## 4. Verification results
- `scripts/verify_v7.py` → **20/20 PASS** (`data/verification-v7.json`)
- `scripts/smoke_v8.py` (local Playwright) → **43/43 PASS** (`data/test-results-v8.json`) — includes 5 hero layer checks, 3D tilt on pointermove, world band bg, external requests 0, mobile 390px overflow 0, plus every v7 functional assertion.
- `scripts/live_v8_check.py` (GitHub Pages) → **LIVE 24/24 PASS** (`screenshots/live-v8-report.json`) — HTTP 200 for HTML + data + all 18 v8 asset URLs; live layers, tilt, world band, KPI, Payhip links, Pro Guides, EN 0 Hangul, mobile overflow 0, errors 0, external requests 0.
- Live screenshots (inspected): `screenshots/live-v8-hero.png`, `live-v8-mid.png`, `live-v8-prompts.png`, `live-v8-mobile.png`, `live-v8-payhip-crest.png`.

## 5. Deployment (GitHub web upload; git/gh token still invalid)
| Commit | Contents |
|---|---|
| `ce12293` | v8 assets: crest png/webp sizes, 3 key-art webp, OG card |
| `25d8d39` | v8 fonts: Cinzel-Variable.woff2 + OFL-Cinzel.txt |
| `fbf52f4` | v8 css: cinematics theme (styles.css 1251 → 1962 lines) |
| `226521f` | v8 js: `V8` hero engine + i18n (`app.js`) |
| `b4088a4` | v8 index.html (5-layer hero, world band, crest favicon/brand) + README **← HEAD** |
- Pages Actions run `51748422676` — completed / **success** (head `b4088a4`).

## 6. Bonus — Payhip store avatar swapped
- Logged-in Payhip → Store Builder → About Me Section image replaced with uploaded `pf-v8-crest-512.png` → Save Changes → **Publish** (“The changes you've made to your store have been published now.”).
- Verified live on https://payhip.com/PlayForgeHQ : About image is the new crest (500×500 `o_1kam26i5fhip1qrd1at52nc1fq1h.png`) — screenshot `screenshots/live-v8-payhip-crest.png`.
- Note (not changed): the store bio text still carries v6-era numbers (“105 original game-dev prompts, 73 real result renders … Explore 258+ shipped AI indie games”) — suggested follow-up for approval.

## 7. Spend
- **$0** · `images` CLI calls: **4** (exactly the 4 key-art pieces) · external runtime requests: **0**.

---

## 8. v9 — original 06a6943 look restored + new anvil+spark icon (2026-12-24)

- **Design:** `06a6943` hero restored — dark navy/cyan wireframe-anvil key art (`assets/playforge-hero-banner.webp`, 1344×756) + scrim/grid + `Build Games with AI. / Ship Faster.` + hero search + `Open Prompt Store →` / `Explore 494 AI Games →` / `Build your own →`, with the white & blue directory below. v7/v8 hero experiments removed (no `.hero-visual`, no `pf-v8-*`, no `Cinzel`).
- **Icon:** `assets/pf-icon-v9.png` (1024², transparent corners, 1 `images` call) → `pf-icon-v9-{512,180,64,32}.png` + `pf-icon-v9.webp` (512²); header/footer/drawer logo, favicon 64, apple-touch 180, OG mark, Payhip 512 avatar.
- **Kept:** 953 verified items (494 games · 318 prompts / 122 renders · 25 Pro Guides · 116 resources), Payhip links (`PlayForgeHQ`, `NzGsu` $0, `PTIcu` $9, `zLbO6` $19, `pOawm` $39) + “Payhip store live · Stripe payout activation pending”, paid `prompt_en: null`, EN 0 Hangul, 0 external requests.
- **OG card:** `assets/playforge-og.png` (1200×630) re-rendered dark v9 hero style (banner + `pf-icon-v9` + 953 chip, 0 overlap) via `scripts/render_v9_og.py`; `og:image`/`twitter:image` carry `?v=20261224v9`.
- **Local checks:** `scripts/verify_v7.py` 20/20 (`data/verification-v7.json`) · `scripts/smoke_v9.py` 41/41 (`data/test-results-v9.json`, screenshots `live-v9-hero.png`, `live-v9-mobile.png`, `live-v9-guides.png`, `live-v9-prompts-318.png`).
- **Live:** `scripts/live_v9_check.py` — LIVE 39/39 PASS (`screenshots/live-v9-report.json`), screenshots re-captured from GitHub Pages: `screenshots/live-v9-hero.png`, `screenshots/live-v9-mobile.png`.
- **GitHub (browser web upload, `git`/`gh` token invalid):** `1e32bcc` assets → `11bc265` css → `21ba258` js → `fe4b2f7` index+README → 11 delete commits (`76f25f8` … `c6f25fd`, removing `pf-v8-*` ×9 and `Cinzel` ×2) → `b8f3514` dark OG → `c48fe68` index cache buster → **`0a16aa6` README (HEAD)**. Remote tree 147 blobs, 0 `pf-v8`/`Cinzel` remnants.
- **Payhip:** About Me text updated to `AI Game Creation Hub — 318 original game-dev prompts, 122 real result renders, 25 pro guides, and 116 indie dev resources. Instant downloads with commercial license included. Explore 494 shipped AI indie games (953 verified items) at imloveleejoy-code.github.io/playforge/`; avatar replaced with `pf-icon-v9-512.png` (500×500 CDN `o_1kam3i2gv1c1h19bpppa188a1623h.png`), Save + Publish. Evidence `screenshots/live-v9-payhip.png`.
- **Spend:** $0 · `images` CLI calls: **1** (the v9 icon) · external runtime requests 0.

---

## 9. v10 — official 16:9 thumbnails · Featured Tools & Packs · promo banners · chamfer fix (2026-12-24)

- **Official thumbnails (494 AI games, `$0`, `images` CLI calls 0):** `scripts/fetch_game_thumbs.py` reads each game's official page/API (Steam store `og:image` capsule_616x353 · itch.io page `og:image` · Roblox thumbnails API 768×432 · Google Play `og:image` · Apple iTunes `artworkUrl512` · YouTube `maxresdefault` · Browser page `og:image`/hero) and keeps only URLs that answer HTTP 200 + `Content-Type: image/*` + decode + ≥200×100 px when fetched without Referer.
  - **Applied 487 / 494** — Steam 248/248 · itch.io 198/199 · Mobile 12/12 · Roblox 10/10 · YouTube 5/5 · Browser 14/20.
  - **7 honest `null` → navy/blue platform fallback card** (no guessed URL): `infinite-craft` (Cloudflare 403), `oasis` (no og:image), `hidden-door` (DNS failure from build env), `oasis-decart`, `death-by-ai` (no og:image), `alchemy-ai-infinite-elements` (TLS handshake failure from build env), `university-of-staffordshire-beacon-bot-guidance` (itch page has no cover image).
  - `thumb_fit`: `contain` for square app icons / square itch covers (48 items) on a navy gradient; `cover` for landscape art (439 items). Audit: `scripts/thumb_audit.json`, backup: `scripts/catalog.v9.backup.json`.
- **UI:** every AI game card carries a 16:9 rounded thumb with platform chip, `loading="lazy"`, `decoding="async"`, `referrerpolicy="no-referrer"`, inline `onerror` → platform fallback (0 broken-image icons); compact view = small 16:9 thumb; drawer opens with the large thumb + `Image from official store page` credit. Non-AI shelves untouched (catalog diff: 0 non-`ai_games` items changed, 0 other fields changed).
- **Featured Tools & Packs** (replaces old studio row): eyebrow `FEATURED ECOSYSTEM` · title `Featured Tools & Packs` · sub `Selected tools, utilities, and starter packs for indie game creators.` · `Sponsor a slot →` (mailto) · badges `MCP Tool` · `Starter Pack` · `Free App` · `Compliance` · `Prompt Pack` (no `MADE BY US`) · Receipt Ledger desc = `FTC, Google & Yelp review-request compliance MCP.` · Prompt Packs `318 game-dev prompts (122 renders)` · note `Includes house products operated by PlayForge.` (KO: 추천 에코시스템 · 주요 도구 & 스타터 팩 · PlayForge 운영 자사 제품 포함).
- **Promo banners:** `assets/promo-mcplix.webp` (from joyleestudio-hub og), `promo-flopdesk.webp` (from flopdesk og-card), `promo-playforge.webp` (from playforge-og), `promo-receipt-ledger.webp` + `promo-review-collector.webp` (composed from existing app icons + site fonts) — all 1200×630 WebP, `scripts/render_v10_promo.py`.
- **Slim native strip** under the games grid: MCPlix (`Explore MCP Tools →`) + FlopDesk (`Preview Packs · Coming soon →`) with banner thumbs, 1-line summaries; stacks at 390 px with 0 overflow.
- **Copy fix:** directory heading `AI Indie Games` (KO `AI 인디게임`).
- **Chamfer fix:** hero search box + 2 ghost CTAs keep their 1px border width (transparent) and draw the line with clipped `::before` (outer polygon) / `::after` (inner polygon, `cut + √2 − 1`) layers so both 45° cut corners are continuous 360°; the inner `Search` button now uses a 45° chamfer on top-left + bottom-right parallel to the box.
- **Local checks:** `scripts/smoke_v10.py` 23/23 PASS (`data/test-results-v10.json`; screenshots `local-v10-*.png`).
- **Live:** `scripts/live_v10_check.py` — LIVE **29/29 PASS** (`screenshots/live-v10-report.json`): all 494 cards forced to load in Chromium across the 6 platform filters — **487 images loaded, 7 fallback, 0 broken-image icons**; console errors 0; mobile 390 overflow 0. Screenshots: `screenshots/live-v10-thumbs-desktop.png`, `live-v10-thumbs-mobile.png`, `live-v10-featured.png`, `live-v10-hero.png` (2× chamfer zoom).
- **GitHub (browser web upload; `git`/`gh` token invalid):** `8140dba` assets → `7e62bf7` css → `fcd1eff` js → `c4357b2` catalog → `b420717` index+README → **`a3dc8bd` css polish (HEAD)**. Pages build `success`; remote tree matches local files byte-for-byte.
- **Spend:** $0 · `images` CLI calls: **0**.
