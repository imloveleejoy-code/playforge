# PlayForge (v10) — AI Game Creation Hub & Game-Dev Prompt Store

**Live:** https://imloveleejoy-code.github.io/playforge/ · **Repo:** https://github.com/imloveleejoy-code/playforge

“Build Games with AI. Ship Faster.” A static, pro studio site in one folder — **953 verified items**:
**494 AI Indie Games & Demos** (AI-native / AI-disclosed, across Steam · itch.io · Mobile · Roblox · Browser · YouTube),
a **Prompt Store** of **318 game-dev prompts** across **10 top × 6 sub = 60 categories** with **122 real result renders** and 10 free samples that copy in one click,
**25 deep Pro Guides** (155 steps · 33 copyable prompt templates · 86 pitfalls · 86 source links all HTTP 200) in five tracks A–E,
and **116 Build Your Own resources** — AI game platforms 14, dev toolkits 68 (incl. 52 advanced open-source MCP servers / agent stacks / art pipelines), asset stores 18, YouTube creators 16.

- `index.html` — single-page app (no build step); deep-navy header, **original 06a6943 key-art hero** (wireframe-anvil banner `assets/playforge-hero-banner.webp` + scrim + grid, `Build Games with AI. Ship Faster.`, hero search, `Open Prompt Store →` / `Explore 494 AI Games →` / `Build your own →`), 5-cell dynamic KPI strip, 4 mega tabs, OG/Twitter meta, `assets/pf-icon-v9-64.png` favicon
- `css/styles.css` — 06a6943 dark-navy/cyan hero + v5–v7 white & blue directory (white `#FFFFFF` · ice `#F4F7FC`/`#EEF4FF` · royal blue `#2563EB` · deep navy `#0B1221`); 4 mega tabs · 5 KPI cells · Pro Guides · Payhip pack cards; local OFL fonts via `@font-face` (Chakra Petch · Inter · JetBrains Mono); zero external requests
- `js/app.js` — **four mega tabs** (AI Indie Games · Prompt Store · **Pro Guides** · Build Your Own), search, platform/pricing/tag filters, sort, grid/compact view, `Load 36 more`, favourites (`localStorage`), detail drawer (platform badge + AI disclosure excerpt), **Prompt Store** (category drill-down, filters, model dropdown, prompt drawer, 1-click copy for free samples), **Pro Guides** (A–E category chips, level chips, search, step-by-step accordion, prompt-template copy buttons, verified source links with HTTP 200 badges), EN/KO toggle (default EN), brand constant `BRAND`, hero/KPI numbers computed live from JSON
- `data/catalog.json` — 610 items: 494 AI games + 116 resources (`meta.platform_counts`, `meta.v7`)
- `data/prompts.json` — 318 prompts (105 v2 + 213 v3 originals; balanced 30–35 per category; 122 images; 10 free samples; 308 paid prompts locked — `prompt_en: null`, only a ≤240-char preview ships)
- `data/guides.json` — 25 Pro Guides from `playforge_pro_library/guides_pro.json` (A–E categories, 155 steps, 33 prompt templates, 86 pitfalls, 86 facts, 86 unique sources)
- `assets/prompt-samples/*.webp` (73 v6) + `assets/prompts/*.webp` (49 v7) — web-optimised result renders (max 1024px, q=86)
- `assets/pf-icon-v9.png` (1024², transparent corners) + `pf-icon-v9-{512,180,64,32}.png` + `pf-icon-v9.webp` — the PlayForge v9 icon: bright royal-blue → cyan gradient rounded square, bold white geometric anvil silhouette + one small diamond spark (no play button, no text, no ornament) — header/footer/drawer logo, PNG favicon (`pf-icon-v9-64.png`), apple-touch (`pf-icon-v9-180.png`), OG mark and 512 Payhip profile. Legacy `playforge-logo.svg`, `playforge-logo-512.png`, `favicon.svg` stay in the folder unreferenced; the v8 crest files were removed
- `assets/playforge-og.png` — 1200×630 OG/Twitter card in the v9 dark hero style (`assets/playforge-hero-banner.webp` key art + `pf-icon-v9` + `Build Games with AI. / Ship Faster.` + 953 verified items chip, no text/icon overlap), rendered by `scripts/render_v9_og.py`; `og:image` / `twitter:image` carry the cache buster `?v=20261224v9`
- `assets/promo-mcplix.webp` · `promo-flopdesk.webp` · `promo-playforge.webp` · `promo-receipt-ledger.webp` · `promo-review-collector.webp` — 1200×630 (WebP) featured-ecosystem card headers + slim native banner thumbs, built by `scripts/render_v10_promo.py` (existing OG cards converted; Receipt Ledger / Review Collector composed from their existing app icons + site fonts, `$0`, no `images` calls)
- `data/catalog.json` → each of the 494 `ai_games` entries carries `thumb_url` (official image URL verified HTTP 200 + image/* + ≥200×100 px, or `null`) and `thumb_fit` (`cover` / `contain`); `meta.v10` records the per-platform counts. **487/494 real official thumbnails, 7 honest `null` → navy/blue platform fallback card** (0 generated images)
- `assets/playforge-hero-banner.webp` — 1344×756 hero key art restored from commit `06a6943`
- `assets/fonts/` — local OFL woff2: **Chakra Petch** 600/700 (display), **Inter** variable (body), **JetBrains Mono** variable (prompt/code) + OFL licence texts
- `data/verification.json` (v2 URLs) · `data/verification-v7.json` · `data/test-results.json` · `data/test-results-v7.json` (Playwright smoke 36/36) · `data/test-results-v9.json` (Playwright smoke 41/41) · `data/test-results-v10.json` (Playwright smoke 23/23) · `data/prompts.v6.backup.json`
- `scripts/` — `merge_v7.py` (idempotent v7 mega-merge), `verify_v7.py`, `smoke_v7.py`, `smoke_v9.py`, `smoke_v10.py`, `fetch_game_thumbs.py` (+ `thumb_audit.json`), `render_brand_assets.py`, `render_v9_og.py`, `render_v10_promo.py`, `sync_prompts.py`, `merge_230.py`, `build_catalog.py`, `verify_links.py`, `playwright_test.py`, backups `catalog.v9.backup.json`, `catalog.v6.backup.json`, `catalog.v2-100.backup.json`
- `VERIFICATION.md` — verification report (v3 → v5 → v7 → v8 → v9 → v10)

### v10 — official 16:9 thumbnails · Featured Tools & Packs · promo banners · chamfer fix (2026-12-24, $0, `images` CLI calls: 0)

- **Official thumbnails for all 494 AI games** (`scripts/fetch_game_thumbs.py`): no image generation. Each `thumb_url` is the image the game's own official page / API declares — Steam store-page `og:image` (`capsule_616x353.jpg`, 248/248), itch.io page `og:image` (198/199), Roblox official thumbnails API 768×432 (10/10), Google Play page `og:image` + Apple iTunes `artworkUrl512` (12/12), YouTube `maxresdefault`/`hqdefault` (5/5), Browser page `og:image`/hero (14/20). Every candidate was fetched without Referer and passed HTTP 200 + `Content-Type: image/*` + decodable + ≥200×100 px; **487/494 applied, 7 `null`** (Cloudflare 403, DNS/TLS failure, or no image on the official page) → clean navy/blue platform graphic fallback. Square app icons and square itch covers use `thumb_fit: contain` on a navy gradient; landscape art fills the 16:9 slot (`object-fit: cover`).
- **Cards + drawer:** every AI game card gets a 16:9 rounded thumb with platform chip (`loading="lazy"`, `decoding="async"`, `referrerpolicy="no-referrer"`, `onerror` → platform fallback, never a broken-image icon); compact list view shows a small 16:9 thumb; the detail drawer opens with the large thumb + `Image from official store page` credit.
- **Featured Tools & Packs** (replaces the old studio row): eyebrow `FEATURED ECOSYSTEM`, title `Featured Tools & Packs`, sub `Selected tools, utilities, and starter packs for indie game creators.`, small `Sponsor a slot →` link (mailto), field badges `MCP Tool` · `Starter Pack` · `Free App` · `Compliance` · `Prompt Pack` (no more repeated MADE BY US), 5 promo-banner card headers, Prompt Packs count `318 game-dev prompts (122 renders)`, honesty note `Includes house products operated by PlayForge.` (KO equivalents included).
- **Slim native banner strip** under the games grid: MCPlix (`Explore MCP Tools →`) + FlopDesk (`Preview Packs · Coming soon →`) with small banner thumbs, 1-line summaries; stacks cleanly at 390 px.
- **Copy + chamfer polish:** directory heading `AI Indie Games` (KO `AI 인디게임`); hero search box + the two ghost CTAs now draw their 1px line with clipped `::before` / `::after` layers (outer polygon / inner polygon `cut + √2 − 1`) so the 45° cut corners keep a continuous 360° 1px border; the inner `Search` button uses the same 45° chamfer on top-left and bottom-right, parallel to the box.
- **Preserved:** 06a6943 hero banner, `pf-icon-v9`, 953 verified items (494 · 318 · 25 · 116), Payhip links + Stripe-pending notice, paid `prompt_en: null`, EN 0 Hangul, local fonts only, 0 external scripts.

### v9 — back to the original look, new anvil+spark icon only (2026-12-24, $0, `images` CLI calls: 1)

- **Design rollback to `06a6943`:** the dark-navy/cyan wireframe-anvil hero banner (`assets/playforge-hero-banner.webp`), hero scrim + grid, `Build Games with AI. Ship Faster.` headline, hero search and the three stacked CTAs (`Open Prompt Store →` · `Explore 494 AI Games →` · `Build your own →`) + the white & blue directory below are restored exactly as first published. All v7/v8 hero experiments (pure-CSS light hero, glass stack, v8 cinematic 3D theme, `Cinzel`, `pf-v8-hero-*`, `pf-v8-world-band`) are removed.
- **Only the icon changed:** the new v9 icon (`pf-icon-v9.webp`, generated once with the `images` CLI) — simplified bright royal-blue→cyan gradient rounded square with a bold white geometric anvil + one small diamond spark (no play button, no text) — is the header, footer and drawer logo; favicon `pf-icon-v9-64.png`, apple-touch `pf-icon-v9-180.png`; the OG card is the v9 dark hero-banner card with the v9 icon mark (`?v=20261224v9` cache buster). The v8 crest files were removed (as were the v8 hero art and Cinzel font).
- **Latest data & honesty kept:** 953 verified items — 494 AI games, 318 prompts (122 real renders), 25 Pro Guides (`data/guides.json` + Pro Guides tab), 116 resources (tools 68); every number is rendered live from JSON. Payhip links (`PlayForgeHQ`, `NzGsu` $0, `PTIcu` $9, `zLbO6` $19, `pOawm` $39) + “Payhip store live · Stripe payout activation pending” notice unchanged; paid `prompt_en: null`; EN mode 0 Hangul; 0 external requests.

### v7 — mega merge (2026-12-24, $0, `images` CLI calls: 0)

- **Catalog:** `extra_ai_games.json` (+236 verified games: Steam 100 · itch.io 136, 0 duplicates) → ai_games **258 → 494** (Steam 248 · itch.io 199 · Browser 20 · Mobile 12 · Roblox 10 · YouTube 5). `pro_resources.json` (+52 open-source MCP/agent/art tools) → tools **16 → 68**, Build Your Own **64 → 116**.
- **Prompts:** `new_prompts_v3.json` (+213 originals, ids VFX-013…MKT-030, 0 Hangul in `prompt_en`, bracket variables on all 213) → **105 → 318**; top counts 32 / 35 / 32 / 32 / 36 / 35 / 30 / 30 / 30 / 30 (textures-3d includes 4 v6 cross-listed items; primary 32). 49 PNG results → WebP in `assets/prompts/` → **122 result images**. Paid bodies stay locked; the 10 v6 free samples remain the only full prompts shipped.
- **Pro Guides:** new `data/guides.json` + **Pro Guides** mega tab (03) — category A–E chips, level chips, search, read time, step accordion, prompt template copy, facts, pitfalls, tools, sources with HTTP 200 badges; 86 unique source URLs all HTTP 200 on 2026-12-24 (1 source is http:// — kept as published).
- **Design:** hero banner image removed → pure-CSS light premium hero (grid + mesh glow + CSS glass stack, dynamic chips). New minimalist **PF** monogram (logo + favicon + 512 PNG), rebuilt OG card. Palette unchanged.
- **Honesty:** Payhip links kept (`PlayForgeHQ`, `NzGsu` $0, `PTIcu` $9, `zLbO6` $19, `pOawm` $39) and “Payhip store live · Stripe payout activation pending” notice kept verbatim. v7 expansion packs show the real planned pack name/price with “checkout opens once Stripe goes live” — no Payhip link is attached to them.

## What is inside

| Shelf | Entries | What it is |
|---|---|---|
| **AI Indie Games & Demos** (`ai_games`) — default tab | **494** | Steam 248 · itch.io 199 · Browser 20 · Mobile 12 · Roblox 10 · YouTube 5. Every entry is AI-native or AI-disclosed; disclosure excerpts preserved |
| AI Game Platforms (`ai_platforms`) | 14 | 01 · Make it — prompt-to-game tools, AI asset generators, platform rules |
| Dev Toolkits & Hubs (`tools`) | 68 | 02 · Build it — 16 v6 tools + 52 advanced open-source MCP servers, agent stacks, ComfyUI/pixel/3D/audio pipelines |
| Asset Stores & Packs (`assets`) | 18 | 03 · Dress it — marketplaces and free packs |
| YouTube Creators (`creators`) | 16 | 04 · Learn it — game-dev, engine, 3D and AI channels |
| **Prompt Store** — mega tab 02 | **318** | 60 categories (10 top × 6 sub) · 122 result images · 10 free samples · 308 paid singles ($2.99 / $3.99 / $4.99) · v3 expansion packs planned |
| **Pro Guides** — mega tab 03 | **25** | 5 tracks A–E · 155 steps · 33 prompt templates · 86 pitfalls · 88 measured facts · 86 verified sources |

### Rebuild / verify locally

```bash
cd projects/ai-game-atlas
python3 scripts/merge_v7.py           # idempotent: rebuilds catalog.json, prompts.json, guides.json, assets/prompts/*.webp from the backups + research
python3 scripts/merge_v7.py --check   # compare in memory vs disk
python3 scripts/render_v9_og.py       # re-render the v9 OG card (hero banner + pf-icon-v9, dark v9 style) (Playwright)
python3 scripts/verify_v7.py          # Python integrity checks → data/verification-v7.json (20/20)
python3 scripts/smoke_v9.py           # Playwright smoke → data/test-results-v9.json (41/41) + live-v9-*.png screenshots
python3 scripts/fetch_game_thumbs.py collect|validate|report|apply   # v10 official thumbnails (resumable cache in /workspace/tmp/pfthumbs)
python3 scripts/render_v10_promo.py   # v10 promo banners → assets/promo-*.webp
python3 scripts/smoke_v10.py          # Playwright smoke → data/test-results-v10.json (23/23)
```

`merge_v7.py` reads only the research folder (`projects/ai-game-atlas-research/playforge_pro_library/` and `prompts/expansion_v3/`), writes once to `scripts/catalog.v6.backup.json` + `data/prompts.v6.backup.json`, then rebuilds deterministically (re-running changes 0 bytes). It never calls the `images` CLI.

## Run locally

```bash
cd projects/ai-game-atlas
python3 -m http.server 8080
# open http://localhost:8080/
```

## Rename the brand

Change `const BRAND = "PlayForge";` at the top of `js/app.js` — header, footer and document title follow. Static `<title>`, meta description, OG/Twitter tags, favicon, OG card and logo files live in `index.html` + `assets/`.
