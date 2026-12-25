# PlayForge (v8) — AI Game Creation Hub & Game-Dev Prompt Store

**Live:** https://imloveleejoy-code.github.io/playforge/ · **Repo:** https://github.com/imloveleejoy-code/playforge

“Build Games with AI. Ship Faster.” A static, pro studio site in one folder — **953 verified items**:
**494 AI Indie Games & Demos** (AI-native / AI-disclosed, across Steam · itch.io · Mobile · Roblox · Browser · YouTube),
a **Prompt Store** of **318 game-dev prompts** across **10 top × 6 sub = 60 categories** with **122 real result renders** and 10 free samples that copy in one click,
**25 deep Pro Guides** (155 steps · 33 copyable prompt templates · 86 pitfalls · 86 source links all HTTP 200) in five tracks A–E,
and **116 Build Your Own resources** — AI game platforms 14, dev toolkits 68 (incl. 52 advanced open-source MCP servers / agent stacks / art pipelines), asset stores 18, YouTube creators 16.

- `index.html` — single-page app (no build step); deep-navy header, **v8 cinematic 5-layer hero** (`pf-v8-hero-bg` full-bleed parallax background → aurora fog + ember canvas → `pf-v8-hero-relic` screen-blend artifact → metallic-bevel / corner-filigree frosted glass copy, KPI rail & CTA → pointer `perspective(1100px)` 3D tilt card), seamless **world band** transition (`pf-v8-world-band`), 5-cell dynamic KPI strip, 4 mega tabs, OG/Twitter meta, `assets/pf-v8-crest-32.png` favicon
- `css/styles.css` — v8 cinematic theme: deep frost navy `#060d1c` → royal/teal `#0a1a35` → ember gold `#f6c565` / ice `#7dd3fc`; dark-glass cards with high-contrast text; local OFL fonts via `@font-face` (**Cinzel** serif display + Chakra Petch + Inter + JetBrains Mono); zero external requests
- `js/app.js` — **four mega tabs** (AI Indie Games · Prompt Store · **Pro Guides** · Build Your Own), search, platform/pricing/tag filters, sort, grid/compact view, `Load 36 more`, favourites (`localStorage`), detail drawer (platform badge + AI disclosure excerpt), **Prompt Store** (category drill-down, filters, model dropdown, prompt drawer, 1-click copy for free samples), **Pro Guides** (A–E category chips, level chips, search, step-by-step accordion, prompt-template copy buttons, verified source links with HTTP 200 badges), EN/KO toggle (default EN), brand constant `BRAND`, hero/KPI numbers computed live from JSON, v8 hero engine (`V8`: rAF ember particles, mouse/scroll parallax, 3D tilt, scroll reveal — all reduced-motion & mobile aware)
- `data/catalog.json` — 610 items: 494 AI games + 116 resources (`meta.platform_counts`, `meta.v7`)
- `data/prompts.json` — 318 prompts (105 v2 + 213 v3 originals; balanced 30–35 per category; 122 images; 10 free samples; 308 paid prompts locked — `prompt_en: null`, only a ≤240-char preview ships)
- `data/guides.json` — 25 Pro Guides from `playforge_pro_library/guides_pro.json` (A–E categories, 155 steps, 33 prompt templates, 86 pitfalls, 86 facts, 86 unique sources)
- `assets/prompt-samples/*.webp` (73 v6) + `assets/prompts/*.webp` (49 v7) — web-optimised result renders (max 1024px, q=86)
- `assets/pf-v8-crest.png` (1024²) + `pf-v8-crest-{512,180,64,32}.png` + `pf-v8-crest.webp` — original forged **PlayForge crest** (brushed steel + ice-blue arcane crystal + ember-gold filigree on deep navy) — header / drawer logo, favicon, OG badge, 512 Payhip profile
- `assets/pf-v8-hero-bg.webp` (16:9) · `assets/pf-v8-hero-relic.webp` (screen-blend artifact) · `assets/pf-v8-world-band.webp` (16:9 seamless transition band) — the 4 `images` CLI key-art pieces (+ PNG masters kept locally)
- `assets/playforge-og.png` — 1200×630 v8 cinematic OG/Twitter card (hero art + crest + relic + 953 · 494 · 318 · 25 · 116)
- `assets/fonts/` — local OFL woff2: **Cinzel** variable (serif display), **Chakra Petch** 600/700 (display), **Inter** variable (body), **JetBrains Mono** variable (prompt/code) + OFL licence texts
- `data/verification.json` (v2 URLs) · `data/verification-v7.json` · `data/test-results.json` · `data/test-results-v7.json` (Playwright smoke 36/36) · `data/test-results-v8.json` (Playwright smoke 43/43) · `data/prompts.v6.backup.json`
- `scripts/` — `merge_v7.py` (idempotent v7 mega-merge), `verify_v7.py`, `smoke_v7.py`, `smoke_v8.py`, `render_brand_assets.py`, `render_v8_assets.py` (v8 OG card), `live_v7_check.py`, `live_v8_check.py`, `sync_prompts.py`, `merge_230.py`, `build_catalog.py`, `verify_links.py`, `playwright_test.py`, backups `catalog.v6.backup.json`, `catalog.v2-100.backup.json`
- `VERIFICATION.md` — verification report (v3 → v5 → v7 → v8)

### v8 — cinematic 3D depth redesign “WotLK × EIGIS” (2026-12-24, $0, `images` CLI calls: exactly 4)

- **Key art (4 images, all original, 0 text/watermark/IP):** `pf-v8-crest.png` (1:1 crest, cropped + 512/180/64/32 + WebP), `pf-v8-hero-bg` (16:9 arcane forge world with calm dark left for the title), `pf-v8-hero-relic` (isolated crystal anvil + rune sword + rune ring on black → screen blend), `pf-v8-world-band` (16:9 twilight mountain band fading to dark on both edges).
- **Hero = 5 layers:** L0 full-bleed bg (scroll/mouse counter-parallax) · L1 aurora fogs + `<canvas>` rAF embers (26 mobile / 76 desktop, paused off-screen) · L2 relic `mix-blend-mode: screen` piercing the dossier frame · L3 metallic bevel + corner filigree + frosted-glass copy, KPI rail, `Free Sample 10` (Payhip `NzGsu`) + `Explore 494 AI Games` CTAs · L4 pointer `perspective(1100px) rotateX/rotateY` 3D tilt card + IntersectionObserver scroll reveals.
- **Seamless world flow:** `#060d1c` → `#0a1a35` directory → full-bleed world band (fog-blended top & bottom, no hard box) → ribbon → Build Your Own → curation band → studio → footer.
- **Data & honesty untouched:** same 953 items (494 · 318 · 25 · 116), same Payhip links (`PlayForgeHQ`, `NzGsu`, `PTIcu`, `zLbO6`, `pOawm`) and “Payhip store live · Stripe payout activation pending” notice, paid `prompt_en` still `null`, EN mode 0 Hangul, 0 external requests.
- **OG card:** rebuilt 1200×630 with `pf-v8-hero-bg` + crest + relic.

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
python3 scripts/render_v8_assets.py       # re-render the v8 cinematic OG card (Playwright)
python3 scripts/verify_v7.py          # Python integrity checks → data/verification-v7.json (20/20)
python3 scripts/smoke_v8.py           # Playwright smoke → data/test-results-v8.json (43/43) + 4 screenshots (live-v8-*.png)
python3 scripts/smoke_v7.py           # previous v7 smoke (36/36) — kept for reference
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
