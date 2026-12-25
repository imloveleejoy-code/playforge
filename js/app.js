/* ============================================================
   PlayForge — app.js
   Single brand constant below; change it here and the whole
   site (title, header, footer, storage keys aside) follows.
   ============================================================ */
const BRAND = "PlayForge";

const STORAGE = {
  lang: "aga:lang:v1",
  favs: "aga:favorites:v1",
  view: "aga:view:v1",
};

/* ───────────── i18n ───────────── */
const I18N = {
  en: {
    "doc.title": "{brand} — AI Game Creation Hub & Game-Dev Prompt Store",
    "a11y.skip": "Skip to directory",
    "a11y.lang": "Language",
    "a11y.view": "View",
    "a11y.pricing": "Pricing filter",
    "a11y.tags": "Tag filter",
    "a11y.platform": "Platform filter",
    "nav.games": "AI Games",
    "nav.prompts": "Prompt Store",
    "nav.guides": "Pro Guides",
    "nav.build": "Build Your Own",
    "nav.studio": "Studio",
    "nav.cta": "Browse AI games",
    "hero.eyebrow": "{verified} verified items · 100% original prompts",
    "hero.title1": "Build Games with AI.",
    "hero.title2": "Ship Faster.",
    "hero.sub": "Your dedicated hub for AI game development — {verified} verified items: {games} AI indie games, {prompts} game-dev prompts with {images} real renders, {guides} deep pro guides and {resources} tools, assets & creators.",
    "hero.searchLabel": "Search AI games, prompts and tools",
    "hero.searchPlaceholder": "Search AI games, prompts, tools, creators…",
    "hero.searchBtn": "Search",
    "hero.ctaPrimary": "Explore {games} AI Games",
    "hero.ctaSecondary": "Build your own",
    "hero.ctaPrompts": "Open Prompt Store",
    "hero.ctaGuides": "Pro Guides",
    "hero.ctaFree": "Free Sample 10",
    "hero.kicker": "Arcane Game Forge",
    "wb.eyebrow": "Forged in the Arcane",
    "wb.title": "Every great game starts with a spark.",
    "hero.trust": "{verified} verified · {games} AI games · {prompts} prompts · {guides} pro guides · {resources} resources · 0 trackers",
    "hero.chipPrompts": "Prompts",
    "hero.chipPromptsSub": "60 categories · {images} renders",
    "hero.chipGuides": "Pro guides",
    "hero.chipGuidesSub": "{steps} steps · {sources} sources",
    "hero.chipGames": "AI games",
    "hero.chipGamesSub": "6 platforms",
    "hero.chipResources": "Resources",
    "hero.chipResourcesSub": "tools · assets · creators",
    "hero.chip1": "AI-built roguelite · 2026",
    "hero.chip2": "AI dialogue game · 2026",
    "hero.chip3": "World model · 2026",
    "hero.chip4": "AI-coded browser game",
    "kpi.entries": "Verified items",
    "kpi.entriesSub": "Games + prompts + pro guides",
    "kpi.games": "AI indie games",
    "kpi.gamesSub": "Across {platforms} platforms",
    "kpi.free": "Free or open source",
    "kpi.freeSub": "No paywall to start",
    "kpi.checked": "Links checked",
    "kpi.checkedSub": "HTTP-verified Dec 24, 2026",
    "kpi.prompts": "Game prompts",
    "kpi.promptsSub": "60 categories · {images} real renders",
    "kpi.guides": "Pro guides",
    "kpi.guidesSub": "{steps} steps · {sources} verified sources",
    "kpi.resources": "Resources",
    "kpi.resourcesSub": "Tools, assets & creators · 100% checked",
    "cat.eyebrow": "Build your own",
    "cat.title": "Everything you need to make your own AI game",
    "cat.sub": "Four shelves that take you from prompt to playable — AI platforms, dev toolkits, asset packs and the creators to follow.",
    "cat.assets.desc": "Marketplaces and free packs for 2D, 3D, textures and sound.",
    "cat.tools.desc": "Engines, editors and curated hubs to actually build the game.",
    "cat.ai_platforms.desc": "Prompt-to-game tools, AI asset generators and platform rules.",
    "cat.ai_games.desc": "AI-native and AI-disclosed indie games, vibe-coded hits and world-model demos.",
    "cat.creators.desc": "Game dev, engine, 3D and AI game channels worth following.",
    "cat.step1": "01 · Make it",
    "cat.step2": "02 · Build it",
    "cat.step3": "03 · Dress it",
    "cat.step4": "04 · Learn it",
    "cat.count": "{n} entries",
    "cat.go": "View →",
    "tab.all": "All",
    "mega.games": "AI Indie Games",
    "mega.gamesSub": "Verified games & demos",
    "mega.prompts": "Prompt Store",
    "mega.promptsSub": "60 categories · 122 real renders",
    "mega.guides": "Pro Guides",
    "mega.guidesSub": "155 steps · 33 prompt templates · verified sources",
    "mega.build": "Build Your Own",
    "mega.buildSub": "Platforms, toolkits, assets, creators",
    "head.build.eyebrow": "Build your own",
    "head.build.title": "Platforms, toolkits, assets & creators",
    "head.build.note": "{resources} hand-checked resources in four shelves — AI game platforms, dev toolkits (including 52 advanced MCP servers & agent stacks), asset stores and YouTube creators. Pick a shelf or browse all {resources}.",
    "head.prompts.eyebrow": "Prompt Store",
    "head.prompts.title": "Game-ready prompts, with real previews",
    "head.prompts.note": "318 original prompts across 60 categories — 105 v2 templates + 213 new v3 originals, all commercially usable. 10 free samples copy in one click; paid prompts stay locked here and ship in the PlayForge Prompt Packs on Payhip.",
    "head.guides.eyebrow": "Pro Guides",
    "head.guides.title": "Deep guides, step by step, source-checked",
    "head.guides.note": "25 advanced guides in five tracks (A–E) — 155 steps, 33 copyable prompt templates, 86 pitfalls and 86 unique source links all verified HTTP 200 on Dec 24, 2026.",
    "footer.linkPrompts": "Prompt Store (318 prompts)",
    "footer.linkGuides": "Pro Guides (25 deep guides)",
    "ps.bannerEyebrow": "Game Prompt Store · 318 prompts · 60 categories",
    "ps.bannerTitle": "Ready-to-paste prompts with real result previews",
    "ps.bannerText": "318 original prompts written by our studio — 105 from v2 plus 213 brand-new v3 templates across all 10 categories, 122 real result renders, sorted by the game-dev workflow from skill VFX to store art.",
    "ps.notice": "Payhip store live · Stripe payout activation pending — Free Sample 10 ($0), Pack 01 · Starter $9, Pack 02 · Art & UI $19, Pack 03 · Complete $39. Free samples copy in one click today; paid packs open on Payhip once Stripe goes live.",
    "ps.payhipFree": "Free Sample 10",
    "ps.payhipBrowse": "Browse Packs on Payhip",
    "ps.packsTitle": "PlayForge Prompt Packs on Payhip",
    "ps.packsStatus": "Payhip store live · Stripe payout activation pending",
    "ps.viewOnPayhip": "View on Payhip",
    "ps.topLabel": "10 categories · 60 subcategories",
    "ps.allCats": "All prompts",
    "ps.resetCat": "Reset category",
    "ps.subAll": "All in this category",
    "ps.searchLabel": "Search prompts",
    "ps.searchPlaceholder": "Search prompts, models, tags…",
    "ps.modelLabel": "Model",
    "ps.modelAll": "All models",
    "ps.f.all": "All",
    "ps.f.free": "Free samples",
    "ps.f.single": "Single $2.99–$5.99",
    "ps.f.image": "Has preview image",
    "ps.results": "Showing <b>{shown}</b> of <b>{total}</b> prompts",
    "ps.loadMore": "Load {n} more",
    "ps.remaining": "{n} more prompts",
    "ps.emptyBody": "Try another keyword, model or category.",
    "ps.clear": "Clear filters",
    "ps.copy": "Copy prompt",
    "ps.copied": "Copied ✓",
    "ps.copyFail": "Copy blocked — select the text instead",
    "ps.free": "FREE",
    "ps.commercial": "Commercial ✓",
    "ps.soon": "Coming soon",
    "ps.stats.prompts": "prompts",
    "ps.stats.categories": "categories",
    "ps.stats.previews": "result previews",
    "ps.stats.free": "free samples",
    "ps.single": "Single",
    "pd.prompt": "Prompt",
    "pd.negative": "Negative rules",
    "pd.engines": "Engine compatibility",
    "pd.variables": "Variables to fill",
    "pd.license": "License",
    "pd.pack": "Included in pack",
    "pd.source": "Source",
    "pd.notes": "Notes",
    "pd.copy": "Copy full prompt",
    "pd.copied": "Copied ✓",
    "pd.lockTitle": "Full prompt is in the PlayForge Prompt Packs",
    "pd.lockText": "Paid prompt bodies stay locked on this page. This prompt ships in the PlayForge Prompt Packs on Payhip (store live · Stripe payout activation pending). Planned single price: {price}.",
    "pd.lockTextRange": "Paid prompt bodies stay locked on this page. This prompt ships in the PlayForge Prompt Packs on Payhip (store live · Stripe payout activation pending). Planned single tier: $2.99–$5.99.",
    "pd.packView": "View on Payhip",
    "pd.packPending": "Payhip store live · Stripe payout activation pending",
    "pd.packIncluded": "Included in",
    "pd.packFreeName": "Free Sample 10",
    "pd.packFreeMeta": "10 prompts + 10 renders · free download",
    "pd.pack1Name": "Pack 01 · Starter — VFX & Characters",
    "pd.pack1Meta": "20 prompts + 20 renders · commercial license",
    "pd.pack2Name": "Pack 02 · Art & UI Bundle",
    "pd.pack2Meta": "73 prompts + 73 renders · commercial license",
    "pd.pack3Name": "Pack 03 · Complete Mega-Pack",
    "pd.pack3Meta": "105 prompts + 73 renders · commercial license",
    "pd.soonSingle": "Single {price} · Coming soon",
    "pd.soonRange": "Single $2.99–$5.99 · Coming soon",
    "pd.packInfo": "{pack} — ${price} · Coming soon",
    "pd.words": "{n} words",
    "pd.sourceOriginal": "Original template — written by our studio",
    "pd.inspired": "Inspired by a public pattern (reference only — wording and subject re-authored)",
    "pd.soonBtn": "Copy — coming soon",
    "pd.freeSample": "Free sample",
    "pd.paid": "Paid single",
    "pd.also": "Also works with",
    "pd.style": "Style",
    "pd.ratio": "Aspect",
    "pd.output": "Output",
    "pd.verified": "Verified {d}",
    "pd.plannedNote": "New in v7 · this expansion pack is planned — checkout opens on Payhip once Stripe goes live.",
    "pg.bannerEyebrow": "PlayForge Pro · {guides} deep guides · {steps} steps",
    "pg.bannerTitle": "Deep, source-checked guides for shipping AI-made games",
    "pg.bannerText": "25 advanced guides across 5 tracks (A–E): end-to-end pipelines, art consistency, code & AI NPCs, sound / store / legal, and real postmortems — with step-by-step accordions, 33 copyable prompt templates and 86 verified source links.",
    "pg.stats.guides": "guides",
    "pg.stats.steps": "steps",
    "pg.stats.prompts": "prompt templates",
    "pg.stats.pitfalls": "pitfalls avoided",
    "pg.stats.sources": "sources · HTTP 200",
    "pg.allCats": "All guides",
    "pg.levelAll": "All levels",
    "pg.level.beginner": "Beginner",
    "pg.level.intermediate": "Intermediate",
    "pg.level.advanced": "Advanced",
    "pg.searchLabel": "Search guides",
    "pg.searchPlaceholder": "Search guides, tools, steps…",
    "pg.results": "Showing <b>{shown}</b> of <b>{total}</b> guides",
    "pg.clear": "Clear filters",
    "pg.emptyBody": "Try another keyword, category or level.",
    "pg.readMin": "{n} min read",
    "pg.stepsShort": "steps",
    "pg.promptsShort": "prompts",
    "pg.sourcesShort": "sources",
    "pg.outcome": "What you get",
    "pg.steps": "Step-by-step",
    "pg.prompts": "Prompt templates",
    "pg.pitfalls": "Pitfalls to avoid",
    "pg.facts": "Measured facts & numbers",
    "pg.tools": "Tools",
    "pg.sources": "Sources · verified HTTP 200",
    "pg.copy": "Copy",
    "pg.copied": "Copied ✓",
    "pg.sourceNote": "Every source link was checked live on Dec 24, 2026 and returned HTTP 200.",
    "ribbon.tag": "From our studio",
    "ribbon.lead": "Inspired to make your own AI game?",
    "ribbon.text": "Explore our studio's tools, audio & starter packs",
    "ribbon.link": "Explore",
    "dir.eyebrow": "The directory",
    "dir.title": "AI indie games first",
    "dir.note": "Curated hub for AI-made indie games — verified Dec 24, 2026. Every game here is AI-native or AI-disclosed; the other shelves are for building your own.",
    "dir.searchLabel": "Search entries",
    "dir.searchPlaceholder": "Search by name, tag or use case…",
    "dir.sortLabel": "Sort",
    "dir.sortFeatured": "Featured first",
    "dir.sortAz": "A → Z",
    "dir.sortNewest": "Newest first",
    "dir.viewGrid": "Grid",
    "dir.viewCompact": "Compact",
    "dir.savedOnly": "Saved only",
    "dir.clear": "Clear filters",
    "dir.results": "Showing <b>{shown}</b> of <b>{total}</b> entries",
    "dir.loadMore": "Load {n} more",
    "dir.remaining": "{n} more entries",
    "pricing.all": "All prices",
    "chip.platform": "Platform",
    "chip.tags": "Tags",
    "platform.all": "All platforms",
    "card.featured": "Featured",
    "card.details": "Details",
    "card.visit": "Visit",
    "card.save": "Save",
    "card.saved": "Saved",
    "card.checked": "Checked {d}",
    "empty.title": "No matches yet",
    "empty.body": "Try another keyword, or clear the filters to see the full hub.",
    "empty.clear": "Clear filters",
    "navy.eyebrow": "Curation principles",
    "navy.title": "How this hub is kept honest",
    "navy.p1t": "Every link checked by hand",
    "navy.p1b": "Each entry was opened on Dec 24, 2026 and its HTTP status recorded. No guessed or made-up URLs.",
    "navy.p2t": "No pay-to-rank, no trackers",
    "navy.p2b": "Zero external scripts, fonts or analytics. Order is editorial only, and every outbound link opens in a new tab.",
    "navy.p3t": "Honest about the scope",
    "navy.p3b": "A curated hub for AI-made indie games — not a claim to list every game ever made. Each entry states how AI was used, and the catalog keeps growing from one JSON file.",
    "navy.p4t": "Know a game we missed?",
    "navy.p4b": "The catalog is a single open file. Ask Pickle to add an AI-made indie game and it lands in the next update with the same checks.",
    "studio.eyebrow": "Built by our studio",
    "studio.title": "More from the same makers",
    "studio.sub": "Independent tools and starter packs we design and run ourselves — for people making their own games.",
    "studio.us": "Made by us",
    "studio.live": "Live",
    "studio.soon": "Coming soon",
    "studio.p1n": "MCPlix Hub",
    "studio.p1d": "11 live MCP utilities for AI agents.",
    "studio.p1a": "Open",
    "studio.p2n": "FlopDesk",
    "studio.p2d": "Creator starter packs · Coming soon.",
    "studio.p2a": "Preview",
    "studio.p3n": "Receipt Ledger",
    "studio.p3d": "Private US receipt & tax organiser.",
    "studio.p3a": "Open",
    "studio.p4n": "Review Collector Guard",
    "studio.p4d": "FTC, Google and Yelp review-request compliance MCP. Joyleestudio creator assets & BGM · Coming soon.",
    "studio.p4a": "View on GitHub",
    "studio.p5n": "PlayForge Prompt Packs",
    "studio.p5d": "105 game-dev prompts — 4 packs on Payhip, from a free sample to the complete library.",
    "studio.p5a": "View on Payhip",
    "drawer.close": "Close",
    "drawer.bestFor": "Best for",
    "drawer.aiDisclosure": "AI disclosure",
    "drawer.pricing": "Pricing",
    "drawer.verified": "Verified",
    "drawer.tags": "Tags",
    "drawer.open": "Open official site",
    "drawer.save": "Save to favourites",
    "drawer.saved": "Saved",
    "footer.tagline": "PlayForge is the AI Game Creation Hub — 318 game-dev prompts, 25 pro guides, 116 tools, assets & creators, and 494 real AI indie games shipped worldwide: 953 verified items. Build Games with AI.",
    "footer.col1": "Categories",
    "footer.linkAssets": "Asset stores & packs",
    "footer.linkTools": "Dev toolkits & hubs",
    "footer.linkAi": "AI game platforms",
    "footer.linkGames": "AI indie games & demos",
    "footer.linkCreators": "YouTube creators",
    "footer.col2": "About",
    "footer.linkCuration": "Curation principles",
    "footer.linkStudio": "Built by our studio",
    "footer.note": "Curated hub for AI-made indie games — verified Dec 24, 2026.",
    "footer.copy": "© 2026 PlayForge · No trackers, no external scripts.",
    "footer.built": "Static site · one JSON catalog",
  },
  ko: {
    "doc.title": "{brand} — AI 게임 제작 허브 & 게임 개발 프롬프트 스토어",
    "a11y.skip": "디렉터리로 건너뛰기",
    "a11y.lang": "언어",
    "a11y.view": "보기 방식",
    "a11y.pricing": "가격 필터",
    "a11y.tags": "태그 필터",
    "a11y.platform": "플랫폼 필터",
    "nav.games": "AI 게임",
    "nav.prompts": "프롬프트 스토어",
    "nav.guides": "Pro 가이드",
    "nav.build": "직접 만들기",
    "nav.studio": "스튜디오",
    "nav.cta": "AI 게임 보기",
    "hero.eyebrow": "검증 항목 {verified}개 · 100% 오리지널 프롬프트",
    "hero.title1": "AI로 게임을 만들고,",
    "hero.title2": "더 빠르게 출시하세요.",
    "hero.sub": "AI 게임 개발을 위한 전문 허브 — 검증 항목 {verified}개: AI 인디게임 {games}개, 실제 결과 렌더 {images}장이 있는 게임 프롬프트 {prompts}종, 심화 Pro 가이드 {guides}편, 도구·에셋·크리에이터 {resources}곳을 한곳에 담았어요.",
    "hero.searchLabel": "AI 게임·프롬프트·툴 검색",
    "hero.searchPlaceholder": "AI 게임, 프롬프트, 툴, 크리에이터 검색…",
    "hero.searchBtn": "검색",
    "hero.ctaPrimary": "AI 게임 {games}개 보기",
    "hero.ctaSecondary": "직접 만들어 보기",
    "hero.ctaPrompts": "프롬프트 스토어 열기",
    "hero.ctaGuides": "Pro 가이드",
    "hero.ctaFree": "무료 샘플 10개",
    "hero.kicker": "아케인 게임 포지",
    "wb.eyebrow": "아케인 대장간에서 벼려낸",
    "wb.title": "모든 위대한 게임은 불꽃 하나에서 시작된다.",
    "hero.trust": "검증 {verified} · AI 게임 {games} · 프롬프트 {prompts} · Pro 가이드 {guides} · 리소스 {resources} · 트래커 0개",
    "hero.chipPrompts": "프롬프트",
    "hero.chipPromptsSub": "60 카테고리 · 렌더 {images}장",
    "hero.chipGuides": "Pro 가이드",
    "hero.chipGuidesSub": "{steps}단계 · 출처 {sources}개",
    "hero.chipGames": "AI 게임",
    "hero.chipGamesSub": "6개 플랫폼",
    "hero.chipResources": "리소스",
    "hero.chipResourcesSub": "툴 · 에셋 · 크리에이터",
    "hero.chip1": "AI 제작 로그라이트 · 2026",
    "hero.chip2": "AI 대화 게임 · 2026",
    "hero.chip3": "월드 모델 · 2026",
    "hero.chip4": "AI 코딩 브라우저 게임",
    "kpi.entries": "검증된 항목",
    "kpi.entriesSub": "게임 + 프롬프트 + Pro 가이드",
    "kpi.games": "AI 인디게임",
    "kpi.gamesSub": "{platforms}개 플랫폼 수록",
    "kpi.free": "무료·오픈소스",
    "kpi.freeSub": "돈 안 내고 시작 가능",
    "kpi.checked": "링크 검증",
    "kpi.checkedSub": "2026년 12월 24일 HTTP 확인",
    "kpi.prompts": "게임 프롬프트",
    "kpi.promptsSub": "60 카테고리 · 실제 렌더 {images}장",
    "kpi.guides": "Pro 가이드",
    "kpi.guidesSub": "{steps}단계 · 검증 출처 {sources}개",
    "kpi.resources": "리소스",
    "kpi.resourcesSub": "툴·에셋·크리에이터 · 100% 확인",
    "cat.eyebrow": "직접 만들기",
    "cat.title": "내 AI 게임을 만들기 위한 모든 것",
    "cat.sub": "프롬프트에서 플레이 가능한 게임까지 — AI 플랫폼, 개발 툴킷, 에셋 팩, 그리고 팔로우할 크리에이터 네 갈래.",
    "cat.assets.desc": "2D·3D·텍스처·사운드 에셋 마켓과 무료 팩.",
    "cat.tools.desc": "엔진, 에디터, 그리고 직접 게임을 만들기 위한 큐레이션 허브.",
    "cat.ai_platforms.desc": "프롬프트로 게임 만들기, AI 에셋 생성기, 플랫폼 규정.",
    "cat.ai_games.desc": "AI 네이티브·AI 고지 인디게임, 바이브 코딩 히트작, 월드 모델 데모.",
    "cat.creators.desc": "게임 개발·엔진·3D·AI 게임을 다루는 유튜브 채널.",
    "cat.step1": "01 · 만들기",
    "cat.step2": "02 · 조립하기",
    "cat.step3": "03 · 꾸미기",
    "cat.step4": "04 · 배우기",
    "cat.count": "{n}개 항목",
    "cat.go": "보기 →",
    "tab.all": "전체",
    "mega.games": "AI 인디게임",
    "mega.gamesSub": "검증된 게임 & 데모",
    "mega.prompts": "프롬프트 스토어",
    "mega.promptsSub": "60 카테고리 · 실제 렌더 122장",
    "mega.guides": "Pro 가이드",
    "mega.guidesSub": "155단계 · 프롬프트 33 · 검증 출처",
    "mega.build": "직접 만들기",
    "mega.buildSub": "플랫폼 · 툴킷 · 에셋 · 크리에이터",
    "head.build.eyebrow": "직접 만들기",
    "head.build.title": "만드는 데 필요한 플랫폼·툴킷·에셋·크리에이터",
    "head.build.note": "네 선반에 담긴 직접 확인한 리소스 {resources}곳 — AI 게임 플랫폼, 개발 툴킷(고급 MCP 서버·에이전트 스택 52종 포함), 에셋 스토어, 유튜브 크리에이터. 선반을 고르거나 {resources}곳 전체를 둘러보세요.",
    "head.prompts.eyebrow": "프롬프트 스토어",
    "head.prompts.title": "실제 결과 이미지로 미리 보는 게임 제작 프롬프트",
    "head.prompts.note": "60개 카테고리 오리지널 프롬프트 318종 — v2 105종 + v3 신규 213종, 전부 상업 이용 가능. 무료 샘플 10종은 1클릭 복사, 유료 프롬프트는 이 페이지에선 잠겨 있고 Payhip의 PlayForge Prompt Packs로 받아요.",
    "head.guides.eyebrow": "Pro 가이드",
    "head.guides.title": "단계별로 따라가는, 출처 검증된 심화 가이드",
    "head.guides.note": "A~E 5개 트랙 심화 가이드 25편 — 155단계, 복사 가능한 프롬프트 템플릿 33개, 실수 방지 86개, 고유 출처 86개 전부 2026년 12월 24일 HTTP 200 확인.",
    "footer.linkPrompts": "프롬프트 스토어 (318종)",
    "footer.linkGuides": "Pro 가이드 (심화 25편)",
    "ps.bannerEyebrow": "게임 프롬프트 스토어 · 318종 · 60 카테고리",
    "ps.bannerTitle": "실제 결과 이미지와 함께, 바로 붙여 쓰는 게임 제작 프롬프트",
    "ps.bannerText": "우리 스튜디오가 직접 쓴 오리지널 프롬프트 318종 — v2 105종 + v3 신규 213종, 실제 결과 렌더 122장 — 스킬 이펙트부터 스토어 아트까지 게임 제작 순서대로 정리했어요.",
    "ps.notice": "Payhip 스토어 라이브 · Stripe 정산 활성화 대기 중 — 무료 샘플 10종($0), Pack 01 · Starter $9, Pack 02 · Art & UI $19, Pack 03 · Complete $39. 무료 샘플 10종은 지금 1클릭 복사돼요. 유료 팩은 Stripe가 활성화되면 Payhip에서 바로 결제돼요.",
    "ps.payhipFree": "무료 샘플 10종",
    "ps.payhipBrowse": "Payhip에서 팩 보기",
    "ps.packsTitle": "Payhip의 PlayForge Prompt Packs",
    "ps.packsStatus": "Payhip 스토어 라이브 · Stripe 정산 활성화 대기 중",
    "ps.viewOnPayhip": "Payhip에서 보기",
    "ps.topLabel": "대분류 10개 · 소분류 60개",
    "ps.allCats": "전체 프롬프트",
    "ps.resetCat": "카테고리 초기화",
    "ps.subAll": "이 카테고리 전체",
    "ps.searchLabel": "프롬프트 검색",
    "ps.searchPlaceholder": "프롬프트, 모델, 태그 검색…",
    "ps.modelLabel": "모델",
    "ps.modelAll": "모든 모델",
    "ps.f.all": "전체",
    "ps.f.free": "무료 샘플",
    "ps.f.single": "단건 $2.99~$5.99",
    "ps.f.image": "결과 이미지 있음",
    "ps.results": "전체 <b>{total}</b>종 중 <b>{shown}</b>종 표시",
    "ps.loadMore": "{n}종 더 보기",
    "ps.remaining": "{n}종 남음",
    "ps.emptyBody": "다른 검색어, 모델, 카테고리로 찾아보세요.",
    "ps.clear": "필터 지우기",
    "ps.copy": "프롬프트 복사",
    "ps.copied": "복사됨 ✓",
    "ps.copyFail": "복사가 막혔어요 — 텍스트를 직접 선택해 주세요",
    "ps.free": "무료",
    "ps.commercial": "상업 ✓",
    "ps.soon": "준비 중",
    "ps.stats.prompts": "프롬프트",
    "ps.stats.categories": "카테고리",
    "ps.stats.previews": "결과 이미지",
    "ps.stats.free": "무료 샘플",
    "ps.single": "단건",
    "pd.prompt": "프롬프트",
    "pd.negative": "네거티브 규칙",
    "pd.engines": "엔진 호환",
    "pd.variables": "채워 넣을 변수",
    "pd.license": "라이선스",
    "pd.pack": "포함된 팩",
    "pd.source": "출처",
    "pd.notes": "메모",
    "pd.copy": "전체 프롬프트 복사",
    "pd.copied": "복사됨 ✓",
    "pd.lockTitle": "전체 프롬프트는 PlayForge Prompt Packs에 있어요",
    "pd.lockText": "유료 프롬프트 원문은 이 페이지에서 잠겨 있어요. 이 프롬프트는 Payhip의 PlayForge Prompt Packs에 포함돼 있어요(스토어 라이브 · Stripe 정산 활성화 대기 중). 예정 단건가 {price}.",
    "pd.lockTextRange": "유료 프롬프트 원문은 이 페이지에서 잠겨 있어요. 이 프롬프트는 Payhip의 PlayForge Prompt Packs에 포함돼 있어요(스토어 라이브 · Stripe 정산 활성화 대기 중). 예정 단건 가격대 $2.99~$5.99.",
    "pd.packView": "Payhip에서 보기",
    "pd.packPending": "Payhip 스토어 라이브 · Stripe 정산 활성화 대기 중",
    "pd.packIncluded": "포함된 팩",
    "pd.packFreeName": "무료 샘플 10종",
    "pd.packFreeMeta": "프롬프트 10종 + 렌더 10장 · 무료 다운로드",
    "pd.pack1Name": "Pack 01 · Starter — VFX & 캐릭터",
    "pd.pack1Meta": "프롬프트 20종 + 렌더 20장 · 상업 라이선스",
    "pd.pack2Name": "Pack 02 · Art & UI 번들",
    "pd.pack2Meta": "프롬프트 73종 + 렌더 73장 · 상업 라이선스",
    "pd.pack3Name": "Pack 03 · Complete 메가팩",
    "pd.pack3Meta": "프롬프트 105종 + 렌더 73장 · 상업 라이선스",
    "pd.soonSingle": "단건 {price} · 준비 중",
    "pd.soonRange": "단건 $2.99~$5.99 · 준비 중",
    "pd.packInfo": "{pack} — ${price} · 준비 중",
    "pd.words": "{n}단어",
    "pd.sourceOriginal": "오리지널 템플릿 — 우리 스튜디오가 직접 작성",
    "pd.inspired": "공개 패턴 참고 (문장·피사체는 전면 새로 작성)",
    "pd.soonBtn": "복사 — 준비 중",
    "pd.freeSample": "무료 샘플",
    "pd.paid": "유료 단건",
    "pd.also": "함께 쓸 수 있는 모델",
    "pd.style": "스타일",
    "pd.ratio": "비율",
    "pd.output": "출력",
    "pd.verified": "검증 {d}",
    "pd.plannedNote": "v7 신규 확장 팩 — Stripe 활성화 후 Payhip 결제가 열려요(준비 중).",
    "pg.bannerEyebrow": "PlayForge Pro · 심화 가이드 {guides}편 · {steps}단계",
    "pg.bannerTitle": "AI로 게임을 출시까지 끌고 가는, 출처 검증된 심화 가이드",
    "pg.bannerText": "5개 트랙(A~E) 심화 가이드 25편 — 엔드투엔드 파이프라인, 아트 일관성, 코드·AI NPC, 사운드·스토어·법적 출시, 실제 출시 후기. 단계별 아코디언, 복사 가능한 프롬프트 템플릿 33개, HTTP 200 검증 출처 86개를 담았어요.",
    "pg.stats.guides": "가이드",
    "pg.stats.steps": "단계",
    "pg.stats.prompts": "프롬프트 템플릿",
    "pg.stats.pitfalls": "실수 방지",
    "pg.stats.sources": "출처 · HTTP 200",
    "pg.allCats": "전체 가이드",
    "pg.levelAll": "모든 난이도",
    "pg.level.beginner": "입문",
    "pg.level.intermediate": "중급",
    "pg.level.advanced": "고급",
    "pg.searchLabel": "가이드 검색",
    "pg.searchPlaceholder": "가이드, 도구, 단계 검색…",
    "pg.results": "전체 <b>{total}</b>편 중 <b>{shown}</b>편 표시",
    "pg.clear": "필터 지우기",
    "pg.emptyBody": "다른 검색어, 카테고리, 난이도로 찾아보세요.",
    "pg.readMin": "{n}분 읽기",
    "pg.stepsShort": "단계",
    "pg.promptsShort": "프롬프트",
    "pg.sourcesShort": "출처",
    "pg.outcome": "무엇을 얻나요",
    "pg.steps": "단계별 따라하기",
    "pg.prompts": "프롬프트 템플릿",
    "pg.pitfalls": "실수 방지",
    "pg.facts": "실측 수치·사실",
    "pg.tools": "도구",
    "pg.sources": "출처 · HTTP 200 검증",
    "pg.copy": "복사",
    "pg.copied": "복사됨 ✓",
    "pg.sourceNote": "모든 출처 링크는 2026년 12월 24일 직접 열어 HTTP 200을 확인했습니다.",
    "ribbon.tag": "우리 스튜디오에서",
    "ribbon.lead": "내 AI 게임도 만들어 보고 싶다면?",
    "ribbon.text": "우리 스튜디오의 도구, 오디오, 스타터 팩을 둘러보세요",
    "ribbon.link": "둘러보기",
    "dir.eyebrow": "디렉터리",
    "dir.title": "AI 인디게임부터 먼저",
    "dir.note": "AI로 만든 인디게임 큐레이션 허브 — 2026년 12월 24일 검증. 게임 항목은 모두 AI 네이티브이거나 AI 활용을 공지한 게임이고, 나머지 선반은 직접 만들기 위한 곳이에요.",
    "dir.searchLabel": "항목 검색",
    "dir.searchPlaceholder": "이름, 태그, 쓰는 상황으로 검색…",
    "dir.sortLabel": "정렬",
    "dir.sortFeatured": "추천 먼저",
    "dir.sortAz": "가나다 → A–Z",
    "dir.sortNewest": "최신순",
    "dir.viewGrid": "그리드",
    "dir.viewCompact": "컴팩트",
    "dir.savedOnly": "저장한 것만",
    "dir.clear": "필터 지우기",
    "dir.results": "전체 <b>{total}</b>개 중 <b>{shown}</b>개 표시",
    "dir.loadMore": "{n}개 더 보기",
    "dir.remaining": "{n}개 남음",
    "pricing.all": "모든 가격",
    "chip.platform": "플랫폼",
    "chip.tags": "태그",
    "platform.all": "모든 플랫폼",
    "card.featured": "추천",
    "card.details": "자세히",
    "card.visit": "열기",
    "card.save": "저장",
    "card.saved": "저장됨",
    "card.checked": "{d} 확인",
    "empty.title": "아직 결과가 없어요",
    "empty.body": "다른 검색어를 넣어 보거나, 필터를 지워 전체 허브를 확인해 보세요.",
    "empty.clear": "필터 지우기",
    "navy.eyebrow": "큐레이션 원칙",
    "navy.title": "이 허브를 정직하게 유지하는 방법",
    "navy.p1t": "모든 링크를 직접 열어 확인",
    "navy.p1b": "2026년 12월 24일에 모든 항목을 열어 HTTP 상태를 기록했습니다. 추측하거나 지어낸 URL은 없어요.",
    "navy.p2t": "광고·순위 장사·트래커 없음",
    "navy.p2b": "외부 스크립트, 외부 폰트, 분석 도구 0개. 순서는 전적으로 편집 기준이고, 모든 외부 링크는 새 창에서 열립니다.",
    "navy.p3t": "범위에 대해 솔직하게",
    "navy.p3b": "세상 모든 게임을 다 담았다는 주장이 아니라, AI로 만든 인디게임 큐레이션 허브입니다. 항목마다 AI를 어떻게 썼는지 적었고, JSON 파일 하나로 계속 늘어나요.",
    "navy.p4t": "빠진 게임을 아시나요?",
    "navy.p4b": "카탈로그는 열린 파일 하나입니다. 피클에게 AI로 만든 인디게임을 말해 주면 같은 검증을 거쳐 다음 업데이트에 들어가요.",
    "studio.eyebrow": "우리 스튜디오 제품",
    "studio.title": "같은 제작팀의 다른 도구",
    "studio.sub": "직접 게임을 만드는 분들을 위해 저희가 기획하고 운영하는 독립 도구와 스타터 팩입니다.",
    "studio.us": "Made by us",
    "studio.live": "라이브",
    "studio.soon": "준비 중",
    "studio.p1n": "MCPlix Hub",
    "studio.p1d": "AI 에이전트를 위한 라이브 MCP 유틸 11종.",
    "studio.p1a": "열기",
    "studio.p2n": "FlopDesk",
    "studio.p2d": "크리에이터 스타터 팩 · 준비 중.",
    "studio.p2a": "미리보기",
    "studio.p3n": "Receipt Ledger",
    "studio.p3d": "미국 영수증·세금 증빙 정리 도구(브라우저 안에서만 처리).",
    "studio.p3a": "열기",
    "studio.p4n": "Review Collector Guard",
    "studio.p4d": "FTC·구글·옐프 리뷰 요청 규정을 검사하는 MCP. Joyleestudio 크리에이터 에셋·BGM · 준비 중.",
    "studio.p4a": "GitHub에서 보기",
    "studio.p5n": "PlayForge Prompt Packs",
    "studio.p5d": "게임 제작 프롬프트 105종 — 무료 샘플부터 전체 라이브러리까지 Payhip 4개 팩.",
    "studio.p5a": "Payhip에서 보기",
    "drawer.close": "닫기",
    "drawer.bestFor": "이럴 때 좋아요",
    "drawer.aiDisclosure": "AI 활용 고지",
    "drawer.pricing": "가격",
    "drawer.verified": "검증일",
    "drawer.tags": "태그",
    "drawer.open": "공식 사이트 열기",
    "drawer.save": "즐겨찾기 저장",
    "drawer.saved": "저장됨",
    "footer.tagline": "PlayForge는 AI로 게임을 만드는 전문 허브 — 게임 개발 프롬프트 318종, 심화 Pro 가이드 25편, 도구·에셋·크리에이터 116곳, 실제 AI 인디게임 494개: 검증 항목 953개. AI로 게임을 만들고 더 빠르게 출시하세요.",
    "footer.col1": "카테고리",
    "footer.linkAssets": "에셋 스토어 & 팩",
    "footer.linkTools": "개발 툴킷 & 허브",
    "footer.linkAi": "AI 게임 플랫폼",
    "footer.linkGames": "AI 인디게임 & 데모",
    "footer.linkCreators": "유튜브 크리에이터",
    "footer.col2": "소개",
    "footer.linkCuration": "큐레이션 원칙",
    "footer.linkStudio": "우리 스튜디오 제품",
    "footer.note": "AI로 만든 인디게임 큐레이션 허브 — 2026년 12월 24일 검증.",
    "footer.copy": "© 2026 PlayForge · 트래커·외부 스크립트 없음.",
    "footer.built": "정적 사이트 · JSON 카탈로그 하나",
  },
};

const CAT_ICONS = {
  assets: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 3 7.5 12 12l9-4.5L12 3Z"/><path d="M3 12.5 12 17l9-4.5"/><path d="M3 17 12 21.5 21 17"/></svg>',
  tools: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 6.5a4 4 0 0 0-5.6 4.9L3 17.3V21h3.7l5.9-5.9a4 4 0 0 0 4.9-5.6l-2.6 2.6-2.3-.4-.4-2.3 2.3-2.9Z"/></svg>',
  ai_platforms: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/><circle cx="12" cy="12" r="3.4"/></svg>',
  ai_games: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6.5" width="19" height="12" rx="4"/><path d="M8 10v4M6 12h4M15.5 11h.01M17.5 13.5h.01"/></svg>',
  creators: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="13" rx="3.5"/><path d="m10.5 9 4.5 2.5-4.5 2.5V9Z"/><path d="M8 21h8"/></svg>',
};

const STUDIO = [
  { key: "p1", url: "https://imloveleejoy-code.github.io/joyleestudio-tools/", status: "live" },
  { key: "p2", url: "https://imloveleejoy-code.github.io/flopdesk/", status: "soon" },
  { key: "p3", url: "https://imloveleejoy-code.github.io/receipt-ledger/", status: "live" },
  { key: "p4", url: "https://github.com/imloveleejoy-code/review-collector-guard-mcp", status: "live" },
  { key: "p5", url: "https://payhip.com/PlayForgeHQ", status: "live" },
];

/* Payhip store — real product URLs (store live · Stripe payout activation pending) */
const PAYHIP = {
  store: "https://payhip.com/PlayForgeHQ",
  freeDef: { url: "https://payhip.com/b/NzGsu", nameKey: "pd.packFreeName", metaKey: "pd.packFreeMeta", price: "$0" },
  p1: { url: "https://payhip.com/b/PTIcu", nameKey: "pd.pack1Name", metaKey: "pd.pack1Meta", price: "$9" },
  p2: { url: "https://payhip.com/b/zLbO6", nameKey: "pd.pack2Name", metaKey: "pd.pack2Meta", price: "$19" },
  p3: { url: "https://payhip.com/b/pOawm", nameKey: "pd.pack3Name", metaKey: "pd.pack3Meta", price: "$39" },
  // prompts that ship inside Pack 01 · Starter (12 VFX + 8 characters)
  p1Ids: new Set(["VFX-001", "VFX-002", "VFX-003", "VFX-004", "VFX-005", "VFX-006", "VFX-007", "VFX-008", "VFX-009", "VFX-010", "VFX-011", "VFX-012", "CHAR-001", "CHAR-002", "CHAR-003", "CHAR-004", "CHAR-005", "CHAR-014", "CHAR-015", "CHAR-017"]),
};
const PAYHIP_P2_PACKS = new Set(["pack_item_icons", "pack_world_tiles", "pack_ui_kit", "pack_store_art"]);
function payhipPackFor(it) {
  if (it.free_sample) return PAYHIP.freeDef;
  if (it.pack_id === "pack_vfx_starter") return PAYHIP.p1;
  if (it.pack_id === "pack_char_sheets") return PAYHIP.p1Ids.has(it.id) ? PAYHIP.p1 : PAYHIP.p2;
  if (PAYHIP_P2_PACKS.has(it.pack_id)) return PAYHIP.p2;
  return PAYHIP.p3;
}

/* ───────────── State ───────────── */
const DEFAULT_CAT = "ai_games"; // AI indie games are the main shelf
const PAGE_SIZE = 36;            // first paint shows 36 cards; "Load 36 more" reveals the rest
const PS_PAGE = 24;              // Prompt Store page size
const PLATFORMS = ["Steam", "itch.io", "Mobile", "Roblox", "Browser", "YouTube"];
const state = {
  lang: "en",
  data: null,
  prompts: null,        // data/prompts.json (Prompt Store)
  guides: null,         // data/guides.json (Pro Guides)
  scope: "games",       // "games" | "all" | "build" | "prompts" | "guides"
  cat: DEFAULT_CAT,
  platform: "all",
  pricing: "all",
  tag: null,
  q: "",
  sort: "featured",
  view: "grid",
  shown: PAGE_SIZE,
  savedOnly: false,
  favs: new Set(),
  drawerId: null,
  promptDrawerId: null,
  lastFocus: null,
};

const ps = {
  top: "all",
  sub: null,
  filter: "all",
  model: "all",
  q: "",
  shown: PS_PAGE,
};

const pg = {
  cat: "all",
  level: "all",
  q: "",
  open: new Set(),      // expanded guide cards
  steps: new Set(),     // expanded step accordions (guideId::index)
};

const STYLE_LABELS = {
  pixel: { en: "Pixel art", ko: "픽셀 · 도트" },
  anime: { en: "Anime / cel-shaded", ko: "애니메 · 셀셰이드" },
  semi_realistic: { en: "Semi-realistic", ko: "반실사" },
  stylized_3d: { en: "Stylized 3D", ko: "스타일라이즈드 3D" },
  low_poly: { en: "Low-poly", ko: "로우폴리" },
  dark_fantasy: { en: "Dark fantasy", ko: "다크 판타지" },
  casual: { en: "Casual / kitsch", ko: "캐주얼 · 키치" },
  flat_vector: { en: "Flat vector", ko: "플랫 벡터" },
  realistic: { en: "Realistic", ko: "사실적" },
};

const PS_ICONS = {
  sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 4.8L18.7 9.7l-4.8 1.9L12 16.4l-1.9-4.8L5.3 9.7l4.8-1.9L12 3Z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/></svg>',
  "user-round": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/></svg>',
  sword: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3l-9.5 9.5"/><path d="M14.5 3H21v6.5"/><path d="m5.5 14.5 4 4"/><path d="m3 21 3.5-3.5"/><path d="m8 13 3 3"/></svg>',
  map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6Z"/><path d="M9 4v14M15 6v14"/></svg>',
  "layout-grid": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5 9 5 9-5Z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m8 7-5 5 5 5"/><path d="m16 7 5 5-5 5"/><path d="m13.5 5-3 14"/></svg>',
  "clipboard-list": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9.5 3.5h5v2h-5z"/><path d="M9 10h6M9 14h6M9 18h4"/></svg>',
  music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
  megaphone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11v2a1 1 0 0 0 1 1h3l7 4V6L7 10H4a1 1 0 0 0-1 1Z"/><path d="M17 8.5a5 5 0 0 1 0 7"/><path d="M6 14v5h3v-4"/></svg>',
};
const COPY_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/></svg>';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const t = (k, vars) => {
  let s = (I18N[state.lang] && I18N[state.lang][k]) ?? I18N.en[k] ?? k;
  if (vars) for (const [a, b] of Object.entries(vars)) s = s.replace(new RegExp("\\{" + a + "\\}", "g"), b);
  return s;
};
const catName = (id) => {
  const c = state.data.meta.categories.find((x) => x.id === id);
  if (!c) return id;
  return state.lang === "ko" ? c.name_ko : c.name_en;
};
const pricingLabel = (p) => {
  const l = state.data.meta.pricing_labels[p];
  return l ? (state.lang === "ko" ? l.ko : l.en) : p;
};
const itemText = (it, field) => (state.lang === "ko" ? it[field + "_ko"] : it[field + "_en"]);

/* ───────────── Static i18n ───────────── */
function applyI18n() {
  document.documentElement.lang = state.lang;
  document.title = t("doc.title", { brand: BRAND });
  $$(".brand-name").forEach((el) => { el.textContent = BRAND; });
  const items = state.data ? state.data.items : [];
  const games = items.filter((i) => i.category === "ai_games");
  const pmeta = state.prompts ? state.prompts.meta : null;
  const gmeta = state.guides ? state.guides.meta : null;
  const i18nVars = {
    total: items.length,
    cats: state.data ? state.data.meta.categories.length : 5,
    games: games.length,
    platforms: state.data ? new Set(games.filter((i) => i.platform).map((i) => i.platform)).size : PLATFORMS.length,
    prompts: pmeta ? pmeta.total : 0,
    images: pmeta ? pmeta.image_count : 0,
    guides: gmeta ? gmeta.total_guides : 0,
    steps: gmeta ? gmeta.total_steps : 0,
    sources: gmeta ? gmeta.unique_sources : 0,
    resources: items.filter((i) => i.category !== "ai_games").length,
    verified: items.length + (pmeta ? pmeta.total : 0) + (gmeta ? gmeta.total_guides : 0),
  };
  $$("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    const v = t(k, i18nVars);
    if (v !== undefined) el.textContent = v;
  });
  $$("[data-i18n-placeholder]").forEach((el) => el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder"))));
  $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))));
  $$(".lang-btn").forEach((b) => {
    const on = b.dataset.lang === state.lang;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
}

/* ───────────── KPI + category cards ───────────── */
function renderKPI() {
  const items = state.data.items;
  const games = items.filter((i) => i.category === "ai_games");
  const promptsTotal = state.prompts ? state.prompts.meta.total : 0;
  const guidesTotal = state.guides ? state.guides.meta.total_guides : 0;
  const resources = items.filter((i) => i.category !== "ai_games").length;
  const verified = items.length + promptsTotal + guidesTotal;
  const set = (sel, v) => { const el = $(sel); if (el) el.textContent = v; };
  set("#kpiEntries", verified);
  set("#kpiGames", games.length);
  set("#kpiPrompts", promptsTotal);
  set("#kpiGuides", guidesTotal);
  set("#kpiResources", resources);
  set("#heroChipPrompts", promptsTotal);
  set("#heroChipGuides", guidesTotal);
  set("#heroChipGames", games.length);
  set("#heroChipResources", resources);
}

function renderCatCards() {
  const grid = $("#catGrid");
  // "Build Your Own" shelves only: AI indie games live in the directory as the default first tab.
  const buildCats = state.data.meta.categories.filter((c) => c.id !== DEFAULT_CAT);
  grid.innerHTML = buildCats
    .map((c, idx) => {
      const n = state.data.items.filter((i) => i.category === c.id).length;
      return `<button type="button" class="cat-card" data-cat="${c.id}">
        <span class="cat-step">${esc(t("cat.step" + (idx + 1)))}</span>
        <span class="cat-ico" aria-hidden="true">${CAT_ICONS[c.id] || ""}</span>
        <h3>${esc(catName(c.id))}</h3>
        <p>${esc(t("cat." + c.id + ".desc"))}</p>
        <span class="cat-foot"><span class="cat-count">${esc(t("cat.count", { n }))}</span><span class="cat-go">${esc(t("cat.go"))}</span></span>
      </button>`;
    })
    .join("");
  $$(".cat-card", grid).forEach((btn) =>
    btn.addEventListener("click", () => {
      setCategory(btn.dataset.cat);
      $("#directory").scrollIntoView({ behavior: "smooth", block: "start" });
    })
  );
}

/* ───────────── Tabs / chips ───────────── */
function renderTabs() {
  const items = state.data.items;
  const cats = state.data.meta.categories;
  const hero = cats.filter((c) => c.id === DEFAULT_CAT);
  const rest = cats.filter((c) => c.id !== DEFAULT_CAT);
  const mk = (c) => ({ id: c.id, name: catName(c.id), n: items.filter((i) => i.category === c.id).length });
  const tabs = hero.map(mk).concat([{ id: "all", name: t("tab.all"), n: items.length }], rest.map(mk));
  const buildAllActive = state.scope === "build" && state.cat === "all";
  $("#dirTabs").innerHTML = tabs
    .map((tb) => {
      const on = !buildAllActive && state.cat === tb.id;
      return `<button type="button" role="tab" class="dir-tab${on ? " is-active" : ""}" data-cat="${tb.id}" aria-selected="${on}">${esc(tb.name)}<span class="tab-count">${tb.n}</span></button>`;
    })
    .join("");
  $$(".dir-tab", $("#dirTabs")).forEach((b) => b.addEventListener("click", () => setCategory(b.dataset.cat, false)));
}

function platformStats() {
  const counts = {};
  PLATFORMS.forEach((p) => { counts[p] = 0; });
  state.data.items.forEach((i) => {
    if (i.category === "ai_games" && i.platform) counts[i.platform] = (counts[i.platform] || 0) + 1;
  });
  return counts;
}

function renderPlatformChips() {
  const wrap = $("#platformChips");
  const onGamesTab = state.scope === "games" && state.cat === DEFAULT_CAT;
  wrap.hidden = !onGamesTab;
  if (!onGamesTab) return;
  const counts = platformStats();
  const opts = ["all"].concat(PLATFORMS);
  wrap.innerHTML =
    `<span class="chip-label">${esc(t("chip.platform"))}</span>` +
    opts
      .map((p) => {
        const label = p === "all" ? t("platform.all") : p;
        const n = p === "all" ? Object.values(counts).reduce((a, b) => a + b, 0) : counts[p] || 0;
        return `<button type="button" class="chip chip-platform${state.platform === p ? " is-active" : ""}" data-platform="${esc(p)}" aria-pressed="${state.platform === p}">${esc(label)}<span class="chip-count">${n}</span></button>`;
      })
      .join("");
  $$("[data-platform]", wrap).forEach((b) =>
    b.addEventListener("click", () => {
      state.platform = b.dataset.platform;
      state.shown = PAGE_SIZE;
      renderPlatformChips();
      renderCards();
    })
  );
}

function renderPricingChips() {
  const opts = ["all", "free", "open_source", "freemium", "paid"];
  $("#pricingChips").innerHTML =
    `<span class="chip-label">${esc(t("drawer.pricing"))}</span>` +
    opts
      .map((p) => {
        const label = p === "all" ? t("pricing.all") : pricingLabel(p);
        return `<button type="button" class="chip${state.pricing === p ? " is-active" : ""}" data-pricing="${p}" aria-pressed="${state.pricing === p}">${esc(label)}</button>`;
      })
      .join("");
  $$("[data-pricing]", $("#pricingChips")).forEach((b) =>
    b.addEventListener("click", () => {
      state.pricing = b.dataset.pricing;
      state.shown = PAGE_SIZE;
      renderPricingChips();
      renderCards();
    })
  );
}

function visibleTagPool() {
  const counts = new Map();
  const base = state.data.items.filter(inScope);
  base.forEach((i) => i.tags.forEach((tg) => {
    if (PLATFORMS.includes(tg)) return; // platforms have their own one-click filter row
    counts.set(tg, (counts.get(tg) || 0) + 1);
  }));
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 14)
    .map((e) => e[0]);
}

function renderTagChips() {
  const pool = visibleTagPool();
  $("#tagChips").innerHTML =
    `<span class="chip-label">${esc(t("chip.tags"))}</span>` +
    pool
      .map((tg) => `<button type="button" class="chip chip-tag${state.tag === tg ? " is-active" : ""}" data-tag="${esc(tg)}" aria-pressed="${state.tag === tg}">${esc(tg)}</button>`)
      .join("");
  $$("[data-tag]", $("#tagChips")).forEach((b) =>
    b.addEventListener("click", () => {
      state.tag = state.tag === b.dataset.tag ? null : b.dataset.tag;
      state.shown = PAGE_SIZE;
      renderTagChips();
      renderCards();
    })
  );
}

/* ───────────── Filtering ───────────── */
function inScope(it) {
  if (state.scope === "build") {
    if (state.cat === "all") return it.category !== DEFAULT_CAT;   // all 64 Build Your Own entries
    return it.category === state.cat;
  }
  if (state.cat === "all") return true;                            // 322 catalog entries
  return it.category === state.cat;
}

function filtered() {
  const lang = state.lang;
  const q = state.q.trim().toLowerCase();
  const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
  let list = state.data.items.filter((it) => {
    if (!inScope(it)) return false;
    if (state.scope === "games" && state.cat === DEFAULT_CAT && state.platform !== "all" && it.platform !== state.platform) return false;
    if (state.pricing !== "all" && it.pricing !== state.pricing) return false;
    if (state.tag && !it.tags.includes(state.tag)) return false;
    if (state.savedOnly && !state.favs.has(it.id)) return false;
    if (tokens.length) {
      const hay = [it.title, it["summary_" + lang], it["best_for_" + lang], it.tags.join(" "), it.platform || "", it.pricing, pricingLabel(it.pricing), catName(it.category)]
        .join(" ")
        .toLowerCase();
      if (!tokens.every((tok) => hay.includes(tok))) return false;
    }
    return true;
  });
  const scored = list.map((it, idx) => ({ it, idx }));
  if (state.sort === "az") scored.sort((a, b) => a.it.title.localeCompare(b.it.title));
  else if (state.sort === "newest") scored.sort((a, b) => (b.it.year || 0) - (a.it.year || 0) || Number(b.it.featured) - Number(a.it.featured) || a.idx - b.idx);
  else scored.sort((a, b) => Number(b.it.featured) - Number(a.it.featured) || a.idx - b.idx);
  return scored.map((s) => s.it);
}

/* ───────────── Cards ───────────── */
function starBtn(it, cls) {
  const on = state.favs.has(it.id);
  return `<button type="button" class="${cls}${on ? " is-fav" : ""}" data-fav="${esc(it.id)}" aria-pressed="${on}" aria-label="${esc(t(on ? "card.saved" : "card.save"))}: ${esc(it.title)}"><span class="star-ico" aria-hidden="true">★</span></button>`;
}

function cardHTML(it) {
  const tags = it.tags.slice(0, 4).map((tg) => `<span class="tag">${esc(tg)}</span>`).join("");
  const yearNote = it.year ? `<span class="card-meta">${it.year}</span>` : `<span class="card-meta">${esc(t("card.checked", { d: it.verified_date }))}</span>`;
  return `<article class="card" data-id="${esc(it.id)}">
    <div class="card-top">
      <span class="chip chip-cat">${esc(catName(it.category))}</span>
      ${it.featured ? `<span class="chip-feat">${esc(t("card.featured"))}</span>` : ""}
      ${starBtn(it, "fav-btn")}
    </div>
    <h3 class="card-title">${esc(it.title)}</h3>
    <p class="card-summary">${esc(itemText(it, "summary"))}</p>
    <div class="card-tags"><span class="tag tag-price-${esc(it.pricing)}">${esc(pricingLabel(it.pricing))}</span>${tags}</div>
    <div class="card-foot">
      ${yearNote}
      <span class="card-actions">
        <button type="button" class="btn-detail" data-detail="${esc(it.id)}">${esc(t("card.details"))}</button>
        <a class="card-visit" href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">${esc(t("card.visit"))}<span aria-hidden="true">↗</span></a>
      </span>
    </div>
  </article>`;
}

function renderCards() {
  const list = filtered();
  const total = list.length;
  const visible = list.slice(0, state.shown);
  const cards = $("#cards");
  cards.classList.toggle("is-compact", state.view === "compact");
  cards.innerHTML = visible.map(cardHTML).join("");
  $("#resultCount").innerHTML = t("dir.results", { shown: visible.length, total });
  const remaining = total - visible.length;
  $("#loadMoreWrap").hidden = remaining <= 0;
  if (remaining > 0) {
    $("#loadMoreBtn").textContent = t("dir.loadMore", { n: Math.min(PAGE_SIZE, remaining) });
    $("#loadMoreHint").textContent = t("dir.remaining", { n: remaining });
  }
  $("#emptyState").hidden = total !== 0;
  $("#clearFilters").hidden = !(state.scope !== "games" || state.cat !== DEFAULT_CAT || state.platform !== "all" || state.pricing !== "all" || state.tag || state.q || state.savedOnly);
  $("#favCount").textContent = state.favs.size;

  $$("[data-fav]", cards).forEach((b) =>
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFav(b.dataset.fav);
    })
  );
  $$("[data-detail]", cards).forEach((b) =>
    b.addEventListener("click", () => openDrawer(b.dataset.detail))
  );
}

/* ───────────── Favourites ───────────── */
function loadFavs() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE.favs) || "[]");
    if (Array.isArray(raw)) state.favs = new Set(raw.filter((x) => typeof x === "string"));
  } catch (e) {
    state.favs = new Set();
  }
}
function saveFavs() {
  try {
    localStorage.setItem(STORAGE.favs, JSON.stringify(Array.from(state.favs)));
  } catch (e) {}
}
function toggleFav(id) {
  if (state.favs.has(id)) state.favs.delete(id);
  else state.favs.add(id);
  saveFavs();
  if (state.drawerId === id) syncDrawerFav();
  renderCards();
}

/* ───────────── Drawer ───────────── */
function openDrawer(id) {
  const it = state.data.items.find((x) => x.id === id);
  if (!it) return;
  state.drawerId = id;
  state.lastFocus = document.activeElement;
  $("#drawerCategory").textContent = `${catName(it.category)}${it.year ? " · " + it.year : ""}`;
  const pbadge = $("#drawerPlatform");
  if (it.platform) {
    pbadge.textContent = it.platform;
    pbadge.dataset.platform = it.platform;
    pbadge.hidden = false;
  } else {
    pbadge.hidden = true;
  }
  $("#drawerTitle").textContent = it.title;
  $("#drawerSummary").textContent = itemText(it, "summary");
  $("#drawerBest").textContent = itemText(it, "best_for");
  const dblock = $("#drawerDisclosureBlock");
  if (it.ai_disclosure_excerpt) {
    $("#drawerDisclosure").textContent = it.ai_disclosure_excerpt;
    dblock.hidden = false;
  } else {
    $("#drawerDisclosure").textContent = "";
    dblock.hidden = true;
  }
  $("#drawerPricing").textContent = pricingLabel(it.pricing);
  $("#drawerVerified").textContent = it.verified_date;
  $("#drawerTags").innerHTML = it.tags.map((tg) => `<span class="tag">${esc(tg)}</span>`).join("");
  $("#drawerUrl").textContent = it.url;
  const link = $("#drawerLink");
  link.href = it.url;
  link.setAttribute("target", "_blank");
  link.setAttribute("rel", "noopener noreferrer");
  syncDrawerFav();
  const drawer = $("#drawer");
  const overlay = $("#drawerOverlay");
  overlay.hidden = false;
  drawer.hidden = false;
  document.body.classList.add("no-scroll");
  requestAnimationFrame(() => {
    overlay.classList.add("is-open");
    drawer.classList.add("is-open");
  });
  $("#drawerClose").focus();
}
function syncDrawerFav() {
  const on = state.favs.has(state.drawerId);
  const btn = $("#drawerFav");
  btn.setAttribute("aria-pressed", on ? "true" : "false");
  $("#drawerFavText").textContent = on ? t("drawer.saved") : t("drawer.save");
}
function closeDrawer() {
  const drawer = $("#drawer");
  const overlay = $("#drawerOverlay");
  if (drawer.hidden) return;
  drawer.classList.remove("is-open");
  overlay.classList.remove("is-open");
  document.body.classList.remove("no-scroll");
  window.setTimeout(() => {
    drawer.hidden = true;
    overlay.hidden = true;
  }, 220);
  state.drawerId = null;
  if (state.lastFocus && typeof state.lastFocus.focus === "function") state.lastFocus.focus();
}

/* ───────────── Section scope: AI games / Prompt Store / Build Your Own ───────────── */
function scopeForCat(cat) {
  if (cat === DEFAULT_CAT) return "games";
  if (cat === "all") return "all";
  return "build";
}

function renderMega() {
  if (!state.data) return;
  const p = state.prompts;
  const g = state.guides;
  $("#megaGamesCount").textContent = state.data.items.filter((i) => i.category === DEFAULT_CAT).length;
  $("#megaPromptsCount").textContent = p ? p.meta.total : 0;
  $("#megaGuidesCount").textContent = g ? g.meta.total_guides : 0;
  $("#megaBuildCount").textContent = state.data.items.filter((i) => i.category !== DEFAULT_CAT).length;
  const active = state.scope === "prompts" ? "prompts" : state.scope === "guides" ? "guides" : state.scope === "build" ? "build" : state.scope === "games" ? "games" : null;
  $$(".mega-tab").forEach((b) => {
    const on = b.dataset.mega === active;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-selected", on ? "true" : "false");
  });
}

function renderHead() {
  const base = state.scope === "prompts" ? "head.prompts" : state.scope === "guides" ? "head.guides" : state.scope === "build" ? "head.build" : "dir";
  const keys = base === "dir"
    ? { eyebrow: "dir.eyebrow", title: "dir.title", note: "dir.note" }
    : { eyebrow: base + ".eyebrow", title: base + ".title", note: base + ".note" };
  $("#dirEyebrow").textContent = t(keys.eyebrow);
  $("#dirTitle").textContent = t(keys.title);
  $("#dirNote").textContent = t(keys.note);
}

function syncPanels() {
  const prompts = state.scope === "prompts";
  const guides = state.scope === "guides";
  $("#dirPanel").hidden = prompts || guides;
  $("#promptStore").hidden = !prompts;
  $("#guidesPanel").hidden = !guides;
}

function renderDirectory() {
  renderTabs();
  renderPlatformChips();
  renderPricingChips();
  renderTagChips();
  renderCards();
}

function renderSection() {
  renderMega();
  renderHead();
  syncPanels();
  if (state.scope === "prompts") renderPromptStore();
  else if (state.scope === "guides") renderGuides();
  else renderDirectory();
}

function setCategory(cat, scroll) {
  state.cat = cat;
  state.scope = scopeForCat(cat);
  state.tag = null;
  state.platform = "all";
  state.shown = PAGE_SIZE;
  renderSection();
  if (scroll) $("#directory").scrollIntoView({ behavior: "smooth", block: "start" });
}

function setMega(mega, scroll) {
  if (mega === "prompts") {
    state.scope = "prompts";
  } else if (mega === "guides") {
    state.scope = "guides";
  } else if (mega === "build") {
    state.scope = "build";
    state.cat = "all";
    state.platform = "all";
    state.tag = null;
    state.shown = PAGE_SIZE;
  } else {
    state.scope = "games";
    state.cat = DEFAULT_CAT;
    state.platform = "all";
    state.tag = null;
    state.pricing = "all";
    state.shown = PAGE_SIZE;
  }
  renderSection();
  if (scroll !== false) {
    const y = $("#directory").getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
}

/* ───────────── Prompt Store ───────────── */
const psItem = (id) => (state.prompts ? state.prompts.items.find((x) => x.id === id) : null);
const psTop = (id) => (state.prompts ? state.prompts.top_categories.find((x) => x.id === id) : null);
const psSub = (topId, subId) => {
  const tp = psTop(topId);
  return tp ? tp.subcategories.find((s) => s.id === subId) : null;
};
const topLabel = (tp) => (state.lang === "ko" ? tp.title_ko : tp.title_en);
const topShort = (tp) => (state.lang === "ko" ? tp.short_ko : tp.short_en);
const topTagline = (tp) => (state.lang === "ko" ? tp.tagline_ko : tp.tagline_en);
const subLabel = (sb) => (state.lang === "ko" ? sb.title_ko : sb.title_en);
const modText = (it) => it.modality_label[state.lang] || it.modality_label.en;
const styleText = (s) => (STYLE_LABELS[s] ? STYLE_LABELS[s][state.lang] : s);
const money = (n) => "$" + (Math.round(n * 100) / 100).toFixed(2);
const priceText = (it) => (it.price_usd != null ? money(it.price_usd) : "$2.99–$5.99");
function outputText(it) {
  const r = String(it.suggested_resolution || "").trim();
  if (!r || /^n\/a$/i.test(r)) return "";
  if (/^n\/a\s*\(/i.test(r)) return r.replace(/^n\/a\s*\(/i, "").replace(/\)\s*$/, "");
  return r;
}

function hexRgb(hex) {
  let h = String(hex || "#2563EB").replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const n = parseInt(h, 16) || 0x2563eb;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function colorVars(hex) {
  const [r, g, b] = hexRgb(hex);
  const d = (x) => Math.round(x * 0.6);
  return `--pc-bg:rgba(${r},${g},${b},.13);--pc-bd:rgba(${r},${g},${b},.3);--pc-fg:rgb(${d(r)},${d(g)},${d(b)})`;
}

function psTypePreview(it, extraClass = "") {
  const tp = psTop(it.top) || { color: "#2563EB", icon: "box" };
  const title = state.lang === "ko" ? it.title_ko : it.title_en;
  let bars = "";
  if (it.modality === "audio") {
    bars = `<span class="pph-bars" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => {
      const h = 22 + Math.round(((Math.sin((i + 1) * 1.6 + it.id.length) + 1) / 2) * 68);
      return `<i style="height:${h}%"></i>`;
    }).join("")}</span>`;
  }
  let lines = "";
  if (it.modality === "code") {
    lines = `<span class="pph-codeblk" aria-hidden="true"><i style="width:64%"></i><i style="width:88%"></i><i style="width:42%"></i><i style="width:74%"></i></span>`;
  } else if (it.modality === "text") {
    lines = `<span class="pph-codeblk pph-lines" aria-hidden="true"><i style="width:92%"></i><i style="width:76%"></i><i style="width:84%"></i><i style="width:50%"></i></span>`;
  }
  const ratio = it.aspect_ratio && it.aspect_ratio !== "n/a" ? `<span class="pph-ratio">${esc(it.aspect_ratio)}</span>` : "";
  return `<div class="pph pph-${esc(it.modality)}${extraClass ? " " + extraClass : ""}" style="${colorVars(tp.color)}">
    <span class="pph-top"><span class="pph-cat">${esc(topShort(tp))}</span>${ratio}</span>
    <span class="pph-mid">
      <span class="pph-glyph" aria-hidden="true">${PS_ICONS[tp.icon] || PS_ICONS.box}</span>
      <span class="pph-title">${esc(title)}</span>
      <span class="pph-model">${esc(it.model_badge)} · ${esc(modText(it))}</span>
    </span>
    ${bars}${lines}
  </div>`;
}

function psCardHTML(it) {
  const tp = psTop(it.top);
  const sb = psSub(it.top, it.sub);
  const title = state.lang === "ko" ? it.title_ko : it.title_en;
  const catChip = sb ? subLabel(sb) : tp ? topLabel(tp) : "";
  const price = it.free_sample
    ? `<span class="pcard-price is-free">${esc(t("ps.free"))}</span>`
    : `<span class="pcard-price">${esc(priceText(it))}</span>`;
  const media = it.image
    ? `<img src="${esc(it.image)}" alt="${esc(it.title_en)}" width="${it.image_w || 1024}" height="${it.image_h || 1024}" loading="lazy" decoding="async">`
    : psTypePreview(it);
  const preview = it.free_sample ? it.prompt_en || "" : it.prompt_preview || "";
  const action = it.free_sample
    ? `<button type="button" class="pcard-copy" data-pcopy="${esc(it.id)}" aria-label="${esc(t("ps.copy"))}: ${esc(title)}">${COPY_ICON}<span>${esc(t("ps.copy"))}</span></button>`
    : `<span class="pcard-soon">${esc(t("ps.soon"))}</span>`;
  return `<article class="pcard${it.free_sample ? " is-free" : ""}" data-pid="${esc(it.id)}">
    <button type="button" class="pcard-media" data-pdetail="${esc(it.id)}" aria-label="${esc(t("card.details"))}: ${esc(title)}">
      ${media}
      <span class="pcard-cat">${esc(catChip)}</span>
      ${price}
    </button>
    <div class="pcard-body">
      <div class="pcard-badges"><span class="model-badge">${esc(it.model_badge)} · ${esc(modText(it))}</span></div>
      <h3 class="pcard-title"><button type="button" class="pcard-title-btn" data-pdetail="${esc(it.id)}">${esc(title)}</button></h3>
      <p class="pcard-prompt${it.free_sample ? " is-free" : " is-locked"}"><span class="pcard-prompt-in">${esc(preview)}</span></p>
      <div class="pcard-foot">
        <span class="pcard-lic">${esc(t("ps.commercial"))}</span>
        ${action}
      </div>
    </div>
  </article>`;
}

function renderPsStats() {
  const m = state.prompts.meta;
  const cells = [
    [m.total, t("ps.stats.prompts")],
    [m.category_count, t("ps.stats.categories")],
    [m.image_count, t("ps.stats.previews")],
    [m.free_count, t("ps.stats.free")],
  ];
  $("#psStats").innerHTML = cells.map(([n, l]) => `<div class="ps-stat"><b>${n}</b><span>${esc(l)}</span></div>`).join("");
  const prices = (m.single_prices_usd && m.single_prices_usd.length ? m.single_prices_usd : m.price_range_usd) || [2.99, 5.99];
  const priceTxt = prices.length > 1 ? `${money(prices[0])}–${money(prices[prices.length - 1])}` : money(prices[0]);
  const packTxt = m.pack_range_usd ? money(m.pack_range_usd[0]) : "$12.99";
  const notice = $("#psNoticeText");
  if (notice) notice.textContent = t("ps.notice", { prices: priceTxt, packFrom: packTxt });
}

function renderPsTopChips() {
  const cats = state.prompts.top_categories;
  const total = state.prompts.items.length;
  const chip = (id, label, n, tp) => {
    const on = ps.top === id;
    const icon = tp ? PS_ICONS[tp.icon] || PS_ICONS.box : PS_ICONS.sparkles;
    return `<button type="button" class="ps-topchip${on ? " is-active" : ""}" data-pstop="${esc(id)}" aria-pressed="${on}"${tp ? ` style="${colorVars(tp.color)}"` : ""}><span class="ico" aria-hidden="true">${icon}</span><span class="nm">${esc(label)}</span><span class="cnt">${n}</span></button>`;
  };
  $("#psTopChips").innerHTML = chip("all", t("ps.allCats"), total, null) + cats.map((tp) => chip(tp.id, topShort(tp), tp.count, tp)).join("");
  $$("[data-pstop]", $("#psTopChips")).forEach((b) =>
    b.addEventListener("click", () => {
      ps.top = b.dataset.pstop;
      ps.sub = null;
      ps.shown = PS_PAGE;
      renderPsTaxonomy();
      renderPsFilterChips();
      renderPsGrid();
    })
  );
}

function renderPsTaxonomy() {
  renderPsTopChips();
  const row = $("#psSubRow");
  $("#psTaxReset").hidden = ps.top === "all" && !ps.sub;
  if (ps.top === "all") {
    row.hidden = true;
    return;
  }
  const tp = psTop(ps.top);
  if (!tp) { row.hidden = true; return; }
  row.hidden = false;
  $("#psSubTitle").innerHTML = `<b>${esc(topLabel(tp))}</b><span> — ${esc(topTagline(tp))}</span>`;
  const subs = tp.subcategories;
  $("#psSubChips").innerHTML =
    `<button type="button" class="ps-subchip${ps.sub ? "" : " is-active"}" data-pssub="" aria-pressed="${!ps.sub}">${esc(t("ps.subAll"))}<span class="cnt">${tp.count}</span></button>` +
    subs.map((sb) =>
      `<button type="button" class="ps-subchip${ps.sub === sb.id ? " is-active" : ""}" data-pssub="${esc(sb.id)}" aria-pressed="${ps.sub === sb.id}">${esc(subLabel(sb))}<span class="cnt">${sb.count}</span></button>`
    ).join("");
  $$("[data-pssub]", $("#psSubChips")).forEach((b) =>
    b.addEventListener("click", () => {
      ps.sub = b.dataset.pssub || null;
      ps.shown = PS_PAGE;
      renderPsTaxonomy();
      renderPsFilterChips();
      renderPsGrid();
    })
  );
}

function psBaseScope() {
  return state.prompts.items.filter((it) => {
    if (ps.top !== "all" && !it.top_ids.includes(ps.top)) return false;
    if (ps.sub && !it.subs.includes(ps.sub)) return false;
    return true;
  });
}

function renderPsFilterChips() {
  const base = psBaseScope();
  const counts = {
    all: base.length,
    free: base.filter((i) => i.free_sample).length,
    single: base.filter((i) => !i.free_sample).length,
    image: base.filter((i) => i.image).length,
  };
  const defs = [["all", t("ps.f.all")], ["free", t("ps.f.free")], ["single", t("ps.f.single")], ["image", t("ps.f.image")]];
  $("#psFilterChips").innerHTML = defs
    .map(([k, label]) =>
      `<button type="button" class="chip${ps.filter === k ? " is-active" : ""}" data-psfilter="${k}" aria-pressed="${ps.filter === k}">${esc(label)}<span class="chip-count">${counts[k]}</span></button>`
    )
    .join("");
  $$("[data-psfilter]", $("#psFilterChips")).forEach((b) =>
    b.addEventListener("click", () => {
      ps.filter = b.dataset.psfilter;
      ps.shown = PS_PAGE;
      renderPsFilterChips();
      renderPsGrid();
    })
  );
}

function renderPsModelOptions() {
  const sel = $("#psModel");
  const models = state.prompts.models;
  if (ps.model !== "all" && !models.some((m) => m.id === ps.model)) ps.model = "all";
  sel.innerHTML =
    `<option value="all">${esc(t("ps.modelAll"))}</option>` +
    models.map((m) => `<option value="${esc(m.id)}">${esc(m.label)} (${m.count})</option>`).join("");
  sel.value = ps.model;
}

function psFiltered() {
  const tokens = ps.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return state.prompts.items.filter((it) => {
    if (ps.top !== "all" && !it.top_ids.includes(ps.top)) return false;
    if (ps.sub && !it.subs.includes(ps.sub)) return false;
    if (ps.filter === "free" && !it.free_sample) return false;
    if (ps.filter === "single" && it.free_sample) return false;
    if (ps.filter === "image" && !it.image) return false;
    if (ps.model !== "all" && !it.model_groups.includes(ps.model)) return false;
    if (tokens.length) {
      const tp = psTop(it.top);
      const sb = psSub(it.top, it.sub);
      const hay = [
        it.id, it.title_en, it.title_ko, it.desc_en, it.desc_ko, it.prompt_preview || "", it.prompt_en || "",
        it.tags.join(" "), it.target_models.join(" "), it.engine_hint.join(" "), it.model_badge, it.license_type,
        tp ? `${tp.title_en} ${tp.title_ko} ${tp.tagline_en} ${tp.tagline_ko}` : "",
        sb ? `${sb.title_en} ${sb.title_ko} ${sb.desc_en} ${sb.desc_ko}` : "",
        it.source_repo || "",
      ].join(" ").toLowerCase();
      if (!tokens.every((tk) => hay.includes(tk))) return false;
    }
    return true;
  });
}

function renderPsGrid() {
  const list = psFiltered();
  const total = list.length;
  const visible = list.slice(0, ps.shown);
  const grid = $("#psGrid");
  grid.innerHTML = visible.map(psCardHTML).join("");
  $("#psResultCount").innerHTML = t("ps.results", { shown: visible.length, total });
  const remaining = total - visible.length;
  $("#psLoadMoreWrap").hidden = remaining <= 0;
  if (remaining > 0) {
    $("#psLoadMoreBtn").textContent = t("ps.loadMore", { n: Math.min(PS_PAGE, remaining) });
    $("#psLoadMoreHint").textContent = t("ps.remaining", { n: remaining });
  }
  $("#psEmpty").hidden = total !== 0;
  $("#psClear").hidden = !(ps.top !== "all" || ps.sub || ps.filter !== "all" || ps.model !== "all" || ps.q.trim());
  $$("[data-pcopy]", grid).forEach((b) =>
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      psCopy(b.dataset.pcopy);
    })
  );
  $$("[data-pdetail]", grid).forEach((b) => b.addEventListener("click", () => openPromptDrawer(b.dataset.pdetail)));
}

function renderPromptStore() {
  if (!state.prompts) return;
  renderPsStats();
  renderPsModelOptions();
  renderPsTaxonomy();
  renderPsFilterChips();
  renderPsGrid();
}

function psClearAll() {
  ps.top = "all";
  ps.sub = null;
  ps.filter = "all";
  ps.model = "all";
  ps.q = "";
  ps.shown = PS_PAGE;
  $("#psSearch").value = "";
  renderPromptStore();
}

/* ───────────── Pro Guides (data/guides.json) ───────────── */
const pgGuide = (id) => (state.guides ? state.guides.items.find((g) => g.id === id) : null);
const pgCat = (id) => (state.guides ? state.guides.meta.categories.find((c) => c.id === id) : null);

function renderPgStats() {
  const m = state.guides.meta;
  const cells = [
    [m.total_guides, t("pg.stats.guides")],
    [m.total_steps, t("pg.stats.steps")],
    [m.total_prompt_templates, t("pg.stats.prompts")],
    [m.total_pitfalls, t("pg.stats.pitfalls")],
    [m.unique_sources, t("pg.stats.sources")],
  ];
  $("#pgStats").innerHTML = cells.map(([n, l]) => `<div class="pg-stat"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("");
}

function renderPgCatChips() {
  const g = state.guides;
  const total = g.items.length;
  const cats = g.meta.categories;
  const chip = (id, label, n, cls) => `<button type="button" class="pg-cat-chip${pg.cat === id ? " is-active" : ""}${cls ? " " + cls : ""}" data-pgcat="${esc(id)}" aria-pressed="${pg.cat === id}">${esc(label)}<span class="cnt">${n}</span></button>`;
  $("#pgCatChips").innerHTML =
    chip("all", t("pg.allCats"), total, "is-all") +
    cats.map((c) => chip(c.id, `${c.id} · ${state.lang === "ko" ? c.name_ko : c.name_en}`, c.count)).join("");
  $$("[data-pgcat]", $("#pgCatChips")).forEach((b) =>
    b.addEventListener("click", () => {
      pg.cat = b.dataset.pgcat;
      renderGuides();
    })
  );
}

function renderPgLevelChips() {
  const g = state.guides;
  const counts = g.meta.level_counts || {};
  const levels = ["beginner", "intermediate", "advanced"];
  const chip = (id, label, n) => `<button type="button" class="chip${pg.level === id ? " is-active" : ""}" data-pglevel="${esc(id)}" aria-pressed="${pg.level === id}">${esc(label)}<span class="chip-count">${n}</span></button>`;
  $("#pgLevelChips").innerHTML =
    chip("all", t("pg.levelAll"), g.items.length) +
    levels.map((lv) => chip(lv, t("pg.level." + lv), counts[lv] || 0)).join("");
  $$("[data-pglevel]", $("#pgLevelChips")).forEach((b) =>
    b.addEventListener("click", () => {
      pg.level = b.dataset.pglevel;
      renderGuides();
    })
  );
}

function pgFiltered() {
  const tokens = pg.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return state.guides.items.filter((g) => {
    if (pg.cat !== "all" && g.category !== pg.cat) return false;
    if (pg.level !== "all" && g.level !== pg.level) return false;
    if (tokens.length) {
      const hay = [
        g.id, g.title_en, g.title_ko, g.hook_en, g.hook_ko, g.outcome_en, g.outcome_ko,
        (g.tags || []).join(" "), (g.tools || []).join(" "),
        (g.steps || []).map((s) => `${s.title_en} ${s.title_ko} ${s.detail_en} ${s.detail_ko}`).join(" "),
        (g.prompt_templates || []).map((p) => `${p.title_en} ${p.title_ko} ${p.body}`).join(" "),
        (g.pitfalls || []).map((p) => `${p.en} ${p.ko}`).join(" "),
      ].join(" ").toLowerCase();
      if (!tokens.every((tk) => hay.includes(tk))) return false;
    }
    return true;
  });
}

function guideCardHTML(g) {
  const ko = state.lang === "ko";
  const c = pgCat(g.category);
  const open = pg.open.has(g.id);
  const title = ko ? g.title_ko : g.title_en;
  const hook = ko ? g.hook_ko : g.hook_en;
  const outcome = ko ? g.outcome_ko : g.outcome_en;
  const catName = c ? (ko ? c.name_ko : c.name_en) : g.category;
  const catColor = { A: "#2563EB", B: "#0891B2", C: "#4F46E5", D: "#0D9488", E: "#C2410C" }[g.category] || "#2563EB";
  const steps = (g.steps || []).map((st, i) => {
    const key = `${g.id}::${i}`;
    const so = pg.steps.has(key);
    const stTitle = ko ? st.title_ko : st.title_en;
    const stDetail = ko ? st.detail_ko : st.detail_en;
    return `<li class="pg-step${so ? " is-open" : ""}">
      <button type="button" class="pg-step-btn" data-gstep="${esc(key)}" aria-expanded="${so}">
        <span class="pg-step-n">${String(i + 1).padStart(2, "0")}</span>
        <span class="pg-step-title">${esc(stTitle)}</span>
        <span class="pg-chev" aria-hidden="true">▾</span>
      </button>
      <div class="pg-step-body"${so ? "" : " hidden"}>${esc(stDetail)}</div>
    </li>`;
  }).join("");
  const pts = (g.prompt_templates || []).map((pt, i) => {
    const key = `${g.id}::pt::${i}`;
    const ptTitle = ko ? pt.title_ko : pt.title_en;
    return `<div class="pg-pt">
      <div class="pg-pt-head">
        <span class="pg-pt-title">${esc(ptTitle)}</span>
        <button type="button" class="pg-copy" data-gcopy="${esc(key)}">${COPY_ICON}<span>${esc(t("pg.copy"))}</span></button>
      </div>
      <pre class="pg-pt-body">${esc(pt.body)}</pre>
    </div>`;
  }).join("");
  const facts = (g.facts || []).map((f) => `<div class="pg-fact"><span class="pg-fact-k">${esc(ko ? f.label_ko : f.label_en)}</span><span class="pg-fact-v">${esc(f.value)}</span></div>`).join("");
  const sources = (g.sources || []).map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)} <span aria-hidden="true">↗</span></a><span class="pg-src-badge">HTTP ${esc(s.http_status)}</span></li>`).join("");

  const body = open ? `<div class="pg-body">
    <div class="pg-outcome"><span class="pg-outcome-k">${esc(t("pg.outcome"))}</span><p>${esc(outcome)}</p></div>
    <div class="pg-sec">
      <h4>${esc(t("pg.steps"))} <span class="pg-sec-n">${g.steps.length}</span></h4>
      <ol class="pg-steps">${steps}</ol>
    </div>
    ${g.prompt_templates && g.prompt_templates.length ? `<div class="pg-sec">
      <h4>${esc(t("pg.prompts"))} <span class="pg-sec-n">${g.prompt_templates.length}</span></h4>
      <div class="pg-pt-list">${pts}</div>
    </div>` : ""}
    <div class="pg-sec">
      <h4>${esc(t("pg.pitfalls"))} <span class="pg-sec-n">${g.pitfalls.length}</span></h4>
      <ul class="pg-pitfalls">${(g.pitfalls || []).map((p) => `<li>${esc(ko ? p.ko : p.en)}</li>`).join("")}</ul>
    </div>
    ${g.facts && g.facts.length ? `<div class="pg-sec"><h4>${esc(t("pg.facts"))}</h4><div class="pg-facts">${facts}</div></div>` : ""}
    ${g.tools && g.tools.length ? `<div class="pg-sec"><h4>${esc(t("pg.tools"))}</h4><div class="tag-row">${g.tools.map((tl) => `<span class="tag">${esc(tl)}</span>`).join("")}</div></div>` : ""}
    <div class="pg-sec">
      <h4>${esc(t("pg.sources"))} <span class="pg-sec-n">${g.sources.length}</span></h4>
      <ul class="pg-sources">${sources}</ul>
      <p class="pg-source-note">${esc(t("pg.sourceNote"))}</p>
    </div>
  </div>` : "";

  return `<article class="pg-card${open ? " is-open" : ""}" data-gid="${esc(g.id)}" style="--pg-accent:${catColor}">
    <button type="button" class="pg-head" data-gtoggle="${esc(g.id)}" aria-expanded="${open}">
      <span class="pg-head-top">
        <span class="pg-chip is-cat">${esc(g.category)} · ${esc(catName)}</span>
        <span class="pg-chip is-level is-${esc(g.level)}">${esc(t("pg.level." + g.level))}</span>
        <span class="pg-chip is-read">${esc(t("pg.readMin", { n: g.read_min }))}</span>
        <span class="pg-head-stats">${g.steps.length} ${esc(t("pg.stepsShort"))} · ${g.prompt_templates.length} ${esc(t("pg.promptsShort"))} · ${g.sources.length} ${esc(t("pg.sourcesShort"))}</span>
      </span>
      <span class="pg-title">${esc(title)}</span>
      <span class="pg-hook">${esc(hook)}</span>
      <span class="pg-chev-lg" aria-hidden="true">▾</span>
    </button>
    ${body}
  </article>`;
}

function bindGuideCardEvents() {
  const list = $("#pgList");
  $$("[data-gtoggle]", list).forEach((b) =>
    b.addEventListener("click", () => {
      const id = b.dataset.gtoggle;
      if (pg.open.has(id)) pg.open.delete(id);
      else pg.open.add(id);
      renderGuidesGrid();
    })
  );
  $$("[data-gstep]", list).forEach((b) =>
    b.addEventListener("click", () => {
      const key = b.dataset.gstep;
      if (pg.steps.has(key)) pg.steps.delete(key);
      else pg.steps.add(key);
      renderGuidesGrid();
    })
  );
  $$("[data-gcopy]", list).forEach((b) =>
    b.addEventListener("click", async () => {
      const [gid, , idx] = b.dataset.gcopy.split("::");
      const g = pgGuide(gid);
      const pt = g && g.prompt_templates[Number(idx)];
      if (!pt) return;
      const ok = await copyText(pt.body);
      showToast(t(ok ? "pg.copied" : "ps.copyFail"));
      const span = b.querySelector("span");
      if (ok && span) {
        span.textContent = t("pg.copied");
        window.setTimeout(() => { span.textContent = t("pg.copy"); }, 1600);
      }
    })
  );
}

function renderGuidesGrid() {
  if (!state.guides) return;
  const list = pgFiltered();
  const total = state.guides.items.length;
  $("#pgList").innerHTML = list.map(guideCardHTML).join("");
  $("#pgResultCount").innerHTML = t("pg.results", { shown: list.length, total });
  $("#pgEmpty").hidden = list.length !== 0;
  $("#pgClear").hidden = !(pg.cat !== "all" || pg.level !== "all" || pg.q.trim());
  bindGuideCardEvents();
}

function renderGuides() {
  if (!state.guides) return;
  renderPgStats();
  renderPgCatChips();
  renderPgLevelChips();
  renderGuidesGrid();
}

function pgClearAll() {
  pg.cat = "all";
  pg.level = "all";
  pg.q = "";
  const inp = $("#pgSearch");
  if (inp) inp.value = "";
  renderGuides();
}

/* ───────────── Copy + toast ───────────── */
let toastTimer = null;
function showToast(msg) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove("is-show"), 1900);
}
async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (e) {}
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  } catch (e) {
    return false;
  }
}
async function psCopy(id, msgKey = "ps.copied") {
  const it = psItem(id);
  if (!it || !it.free_sample || !it.prompt_en) return;
  const ok = await copyText(it.prompt_en);
  document.documentElement.dataset.lastCopy = ok ? id : "";
  showToast(t(ok ? msgKey : "ps.copyFail"));
}

/* ───────────── Prompt drawer ───────────── */
function openPromptDrawer(id) {
  const it = psItem(id);
  if (!it) return;
  state.promptDrawerId = id;
  state.lastFocus = document.activeElement;
  renderPromptDrawer();
  const d = $("#pDrawer");
  const o = $("#pDrawerOverlay");
  o.hidden = false;
  d.hidden = false;
  document.body.classList.add("no-scroll");
  requestAnimationFrame(() => {
    o.classList.add("is-open");
    d.classList.add("is-open");
  });
  $("#pDrawerClose").focus();
}

function closePromptDrawer() {
  const d = $("#pDrawer");
  const o = $("#pDrawerOverlay");
  if (!d || d.hidden) return;
  d.classList.remove("is-open");
  o.classList.remove("is-open");
  document.body.classList.remove("no-scroll");
  window.setTimeout(() => {
    d.hidden = true;
    o.hidden = true;
  }, 220);
  state.promptDrawerId = null;
  if (state.lastFocus && typeof state.lastFocus.focus === "function") state.lastFocus.focus();
}

function renderPromptDrawer() {
  const it = psItem(state.promptDrawerId);
  if (!it) return;
  const L = state.lang;
  const tp = psTop(it.top);
  const sb = psSub(it.top, it.sub);
  $("#pDrawerTop").textContent = tp ? topLabel(tp) : "";
  $("#pDrawerSub").textContent = sb ? subLabel(sb) : "";
  $("#pDrawerHero").innerHTML = it.image
    ? `<img src="${esc(it.image)}" alt="${esc(it.title_en)}" width="${it.image_w || 1024}" height="${it.image_h || 1024}" decoding="async">`
    : psTypePreview(it, "pd-pph");
  $("#pDrawerTitle").textContent = L === "ko" ? it.title_ko : it.title_en;
  const alt = $("#pDrawerAlt");
  if (L === "ko" && it.title_en && it.title_en !== it.title_ko) {
    alt.textContent = it.title_en;
    alt.hidden = false;
  } else {
    alt.textContent = "";
    alt.hidden = true;
  }
  const desc = (L === "ko" ? it.desc_ko : it.desc_en) || "";
  const extra = L === "ko" && it.notes_ko ? ` ${it.notes_ko}` : "";
  $("#pDrawerDesc").textContent = desc + extra;

  const badges = [];
  badges.push(`<span class="model-badge model-badge-lg">${esc(it.model_badge)} · ${esc(modText(it))}</span>`);
  if (it.free_sample) badges.push(`<span class="pd-badge is-free">${esc(t("pd.freeSample"))}</span>`);
  else badges.push(`<span class="pd-badge is-paid">${esc(t("ps.single"))} ${esc(priceText(it))} · ${esc(t("ps.soon"))}</span>`);
  badges.push(`<span class="pd-badge is-ok">${esc(t("ps.commercial"))}</span>`);
  if (it.art_style && it.art_style !== "n/a") badges.push(`<span class="pd-badge">${esc(t("pd.style"))} <b>${esc(styleText(it.art_style))}</b></span>`);
  if (it.aspect_ratio && it.aspect_ratio !== "n/a") badges.push(`<span class="pd-badge">${esc(t("pd.ratio"))} <b>${esc(it.aspect_ratio)}</b></span>`);
  const outTxt = outputText(it);
  if (outTxt) badges.push(`<span class="pd-badge">${esc(t("pd.output"))} <b>${esc(outTxt)}</b></span>`);
  badges.push(`<span class="pd-badge">${esc(t("pd.verified", { d: it.verified_date || "" }))}</span>`);
  $("#pDrawerBadges").innerHTML = badges.join("");

  const others = (it.target_models || []).filter((m) => m !== it.model_badge && !(it.model_badge === "Claude / Codex" && (m === "Claude Code" || m === "Codex")));
  const also = $("#pDrawerAlso");
  also.textContent = others.length ? `${t("pd.also")}: ${others.join(" · ")}` : "";
  also.hidden = !others.length;

  const locked = !!it.prompt_locked;
  $("#pDrawerPromptBox").classList.toggle("is-locked", locked);
  $("#pDrawerPrompt").textContent = locked ? it.prompt_preview || "" : it.prompt_en || "";
  $("#pDrawerLock").hidden = !locked;
  $("#pDrawerWords").textContent = t("pd.words", { n: it.prompt_words });
  const copy = $("#pDrawerCopy");
  const soon = $("#pDrawerSoon");
  if (locked) {
    $("#pDrawerLockText").textContent = t(it.price_usd != null ? "pd.lockText" : "pd.lockTextRange", { price: it.price_usd != null ? money(it.price_usd) : "$2.99–$5.99" });
    copy.disabled = true;
    copy.classList.remove("btn-primary");
    copy.classList.add("btn-ghost", "is-soon");
    $("#pDrawerCopyText").textContent = t("pd.soonBtn");
    soon.hidden = false;
    soon.textContent = t(it.price_usd != null ? "pd.soonSingle" : "pd.soonRange", { price: it.price_usd != null ? money(it.price_usd) : "$2.99–$5.99" });
  } else {
    $("#pDrawerLockText").textContent = "";
    copy.disabled = false;
    copy.classList.remove("btn-ghost", "is-soon");
    copy.classList.add("btn-primary");
    $("#pDrawerCopyText").textContent = t("pd.copy");
    soon.hidden = true;
  }

  $("#pDrawerNeg").innerHTML = (it.negative_rules || []).map((r) => `<span class="tag tag-neg">${esc(r)}</span>`).join("");
  const eng = it.engine_hint || [];
  $("#pDrawerEnginesBlock").hidden = eng.length === 0;
  $("#pDrawerEngines").innerHTML = eng.map((e) => `<span class="tag">${esc(e)}</span>`).join("");
  const vars = it.variables || [];
  $("#pDrawerVarsBlock").hidden = vars.length === 0;
  const defaults = it.variable_defaults || {};
  $("#pDrawerVars").innerHTML = vars.map((v) => {
    const d = defaults[v];
    return `<span class="tag tag-var"${d ? ` title="${esc(String(d))}"` : ""}>${esc(v)}</span>`;
  }).join("");
  $("#pDrawerLicense").textContent = L === "ko" ? it.license_ko : it.license_en;

  const pack = $("#pDrawerPackBlock");
  if (it.pack_id) {
    pack.hidden = false;
    if (it.v3) {
      // v7 expansion packs are planned: show the real pack name/price, no Payhip link yet
      const nm = L === "ko" ? (it.pack_title_ko || it.pack_title_en) : (it.pack_title_en || it.pack_title_ko);
      const price = it.pack_price_usd != null ? money(it.pack_price_usd) : "";
      $("#pDrawerPack").innerHTML =
        `<span class="pd-pack-name">${esc(nm)}${price ? " — " + esc(price) : ""}</span>` +
        `<span class="pd-pack-meta">${esc(t("pd.plannedNote"))}</span>`;
    } else {
      const pk = payhipPackFor(it);
      $("#pDrawerPack").innerHTML =
        `<span class="pd-pack-name">${esc(t(pk.nameKey))} — ${esc(pk.price)}</span>` +
        `<span class="pd-pack-meta">${esc(t(pk.metaKey))}</span>` +
        `<a class="pd-pack-link" href="${esc(pk.url)}" target="_blank" rel="noopener noreferrer">${esc(t("pd.packView"))} <span aria-hidden="true">↗</span></a>` +
        `<span class="pd-pack-note">${esc(t("pd.packPending"))}</span>`;
    }
  } else {
    pack.hidden = true;
  }

  const srcEl = $("#pDrawerSource");
  if (it.source_url) {
    srcEl.innerHTML = `<a class="pd-src-link" href="${esc(it.source_url)}" target="_blank" rel="noopener noreferrer">${esc(it.source_repo || it.source_url)} <span aria-hidden="true">↗</span></a>`;
  } else {
    srcEl.textContent = t("pd.sourceOriginal");
  }
  const insp = $("#pDrawerInspired");
  if (it.inspired_url) {
    insp.hidden = false;
    insp.innerHTML = `${esc(t("pd.inspired"))}: <a class="pd-src-link" href="${esc(it.inspired_url)}" target="_blank" rel="noopener noreferrer">${esc(it.inspired_url.replace(/^https:\/\/github\.com\//, ""))} <span aria-hidden="true">↗</span></a>`;
  } else {
    insp.hidden = true;
    insp.innerHTML = "";
  }

  const nb = $("#pDrawerNotesBlock");
  if (L === "ko" && it.notes_ko) {
    nb.hidden = false;
    $("#pDrawerNotes").textContent = it.notes_ko;
  } else {
    nb.hidden = true;
  }
}

/* ───────────── Studio cards ───────────── */
function renderStudio() {
  $("#studioGrid").innerHTML = STUDIO.map((p) => {
    const soon = p.status === "soon";
    return `<article class="studio-card${soon ? " is-soon" : ""}">
      <div class="studio-top">
        <span class="pill-us">${esc(t("studio.us"))}</span>
        <span class="pill-status ${soon ? "pill-soon" : "pill-live"}">${esc(t(soon ? "studio.soon" : "studio.live"))}</span>
      </div>
      <h3>${esc(t("studio." + p.key + "n"))}</h3>
      <p>${esc(t("studio." + p.key + "d"))}</p>
      <a class="studio-open" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(t("studio." + p.key + "a"))} <span aria-hidden="true">→</span></a>
    </article>`;
  }).join("");
}

/* ───────────── Language ───────────── */
function setLang(lang) {
  state.lang = lang === "ko" ? "ko" : "en";
  try {
    localStorage.setItem(STORAGE.lang, state.lang);
  } catch (e) {}
  applyI18n();
  renderKPI();
  renderCatCards();
  renderStudio();
  renderSection();
  if (state.drawerId) openDrawer(state.drawerId);
  syncDrawerFav();
  if (state.promptDrawerId) renderPromptDrawer();
}

/* ───────────── v8 cinematic hero: ember particles · 3D tilt · parallax · scroll reveal ───────────── */
const V8 = (() => {
  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function startEmbers() {
    const cv = $("#heroEmbers");
    const hero = $(".hero");
    if (!cv || !hero || reduce || !cv.getContext) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const mobile = window.matchMedia("(max-width: 720px)").matches;
    const COUNT = mobile ? 26 : 76;
    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    const COLORS = ["255,196,107", "125,211,252", "253,230,138", "147,197,253"];
    const P = [];
    function size() {
      const r = cv.getBoundingClientRect();
      w = r.width; h = r.height;
      cv.width = Math.max(1, Math.round(w * dpr));
      cv.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function spawn(init) {
      const ember = Math.random() < 0.64;
      return {
        x: w * (0.42 + Math.random() * 0.62),
        y: init ? Math.random() * h : h + 10,
        r: ember ? 0.8 + Math.random() * 2.0 : 0.6 + Math.random() * 1.2,
        vy: -(0.16 + Math.random() * 0.5) * (ember ? 1 : 0.72),
        vx: (Math.random() - 0.5) * 0.3,
        a: 0.22 + Math.random() * 0.6,
        tw: Math.random() * Math.PI * 2,
        c: ember ? COLORS[Math.random() < 0.5 ? 0 : 2] : COLORS[Math.random() < 0.5 ? 1 : 3],
      };
    }
    size();
    for (let i = 0; i < COUNT; i++) P.push(spawn(true));
    let visible = true, raf = 0, last = 0;
    function tick(t) {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(48, t - last) / 16.67;
      last = t;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < P.length; i++) {
        const p = P[i];
        p.x += p.vx * dt + Math.sin((t * 0.001 + p.tw) * 0.7) * 0.16 * dt;
        p.y += p.vy * dt;
        p.tw += 0.03 * dt;
        if (p.y < -14 || p.x < w * 0.28 || p.x > w + 14) P[i] = spawn(false);
        const flick = 0.62 + 0.38 * Math.sin(p.tw * 1.7);
        const rad = p.r * 3.4;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad);
        g.addColorStop(0, "rgba(" + p.c + "," + (p.a * flick).toFixed(3) + ")");
        g.addColorStop(0.34, "rgba(" + p.c + "," + (p.a * flick * 0.34).toFixed(3) + ")");
        g.addColorStop(1, "rgba(" + p.c + ",0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(tick);
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((es) => {
        visible = es[0].isIntersecting;
        if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
      }, { threshold: 0.02 }).observe(hero);
    }
    window.addEventListener("resize", () => { size(); }, { passive: true });
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }

  function startParallax() {
    const hero = $(".hero");
    if (!hero || reduce) return;
    const bg = $("#heroBg");
    const relic = $("#heroRelic");
    const tilt = $("#heroTilt");
    const isTouch = window.matchMedia("(hover: none)").matches;
    let tx = 0, ty = 0, cx = 0, cy = 0, sy = 0, csy = 0, raf = 0;
    const near = (a, b) => Math.abs(a - b) < 0.001;
    function apply() {
      raf = 0;
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      csy += (sy - csy) * 0.2;
      if (near(tx, cx) && near(ty, cy) && Math.abs(sy - csy) < 0.05) { cx = tx; cy = ty; csy = sy; }
      if (bg) bg.style.transform = "translate3d(" + (cx * -10).toFixed(2) + "px," + (cy * -7 - csy * 0.14).toFixed(2) + "px,0) scale(1.07)";
      if (relic) relic.style.transform = "translate3d(" + (cx * 16).toFixed(2) + "px,calc(-47% + " + (cy * 11 - csy * 0.06).toFixed(2) + "px),0)";
      if (tilt) tilt.style.transform = "perspective(1100px) rotateX(" + (cy * -6).toFixed(2) + "deg) rotateY(" + (cx * 8).toFixed(2) + "deg)";
      if (!near(tx, cx) || !near(ty, cy) || Math.abs(sy - csy) >= 0.05) raf = requestAnimationFrame(apply);
    }
    function kick() { if (!raf) raf = requestAnimationFrame(apply); }
    if (!isTouch) {
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
        kick();
      }, { passive: true });
      hero.addEventListener("pointerleave", () => { tx = 0; ty = 0; kick(); });
    }
    window.addEventListener("scroll", () => { sy = Math.min(window.scrollY, 700); kick(); }, { passive: true });
  }

  function startReveal() {
    const targets = $$(".section-head, .kpi-strip, .mega-tabs, .toolbar, .ps-banner, .ps-notice, .ps-packs, .ps-taxonomy, .pg-banner, .pg-taxonomy, .ribbon, .cat-grid, .navy-head, .navy-grid, .studio-grid, .world-band .wb-inner, .result-bar");
    targets.forEach((el) => el.classList.add("reveal"));
    if (reduce || !("IntersectionObserver" in window)) { targets.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -4% 0px", threshold: 0.04 });
    targets.forEach((el) => io.observe(el));
  }

  function boot() {
    try { startEmbers(); } catch (e) {}
    try { startParallax(); } catch (e) {}
    try { startReveal(); } catch (e) {}
  }
  return { boot };
})();

/* ───────────── Init ───────────── */
function bindEvents() {
  $$(".lang-btn").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

  // three big section tabs + every "jump to section" link
  $$(".mega-tab").forEach((b) => b.addEventListener("click", () => setMega(b.dataset.mega)));
  $$("[data-mega-jump]").forEach((el) =>
    el.addEventListener("click", (e) => {
      e.preventDefault();
      setMega(el.dataset.megaJump);
    })
  );

  const heroForm = $("#heroSearchForm");
  heroForm.addEventListener("submit", (e) => {
    e.preventDefault();
    state.q = $("#heroSearch").value;
    $("#dirSearch").value = state.q;
    state.savedOnly = false;
    state.shown = PAGE_SIZE;
    if (state.scope === "prompts" || state.scope === "build" || state.scope === "guides") {
      state.scope = "all";
      state.cat = "all";
      renderSection();
    }
    $("#savedToggle").setAttribute("aria-pressed", "false");
    renderCards();
    $("#directory").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  $("#dirSearch").addEventListener("input", (e) => {
    state.q = e.target.value;
    state.shown = PAGE_SIZE;
    renderCards();
  });

  $("#sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    state.shown = PAGE_SIZE;
    renderCards();
  });

  $("#loadMoreBtn").addEventListener("click", () => {
    state.shown += PAGE_SIZE;
    renderCards();
  });

  $$(".view-btn").forEach((b) =>
    b.addEventListener("click", () => {
      state.view = b.dataset.view;
      $$(".view-btn").forEach((x) => {
        const on = x === b;
        x.classList.toggle("is-active", on);
        x.setAttribute("aria-pressed", on ? "true" : "false");
      });
      try {
        localStorage.setItem(STORAGE.view, state.view);
      } catch (e) {}
      renderCards();
    })
  );

  $("#savedToggle").addEventListener("click", () => {
    state.savedOnly = !state.savedOnly;
    state.shown = PAGE_SIZE;
    $("#savedToggle").setAttribute("aria-pressed", state.savedOnly ? "true" : "false");
    renderCards();
  });

  const clearAll = () => {
    state.scope = "games";
    state.cat = DEFAULT_CAT;
    state.platform = "all";
    state.pricing = "all";
    state.tag = null;
    state.q = "";
    state.shown = PAGE_SIZE;
    state.savedOnly = false;
    $("#dirSearch").value = "";
    $("#heroSearch").value = "";
    $("#savedToggle").setAttribute("aria-pressed", "false");
    renderSection();
  };
  $("#clearFilters").addEventListener("click", clearAll);
  $("#emptyClear").addEventListener("click", clearAll);

  $$("[data-cat-jump]").forEach((a) => a.addEventListener("click", () => setCategory(a.dataset.catJump, false)));

  $("#drawerClose").addEventListener("click", closeDrawer);
  $("#drawerOverlay").addEventListener("click", closeDrawer);
  $("#drawerFav").addEventListener("click", () => {
    if (state.drawerId) toggleFav(state.drawerId);
  });

  // ── Prompt Store controls ──
  $("#psSearch").addEventListener("input", (e) => {
    ps.q = e.target.value;
    ps.shown = PS_PAGE;
    renderPsGrid();
  });
  $("#psModel").addEventListener("change", (e) => {
    ps.model = e.target.value;
    ps.shown = PS_PAGE;
    renderPsGrid();
  });
  $("#psLoadMoreBtn").addEventListener("click", () => {
    ps.shown += PS_PAGE;
    renderPsGrid();
  });
  $("#psTaxReset").addEventListener("click", () => {
    ps.top = "all";
    ps.sub = null;
    ps.shown = PS_PAGE;
    renderPsTaxonomy();
    renderPsFilterChips();
    renderPsGrid();
  });
  $("#psClear").addEventListener("click", psClearAll);
  $("#psEmptyClear").addEventListener("click", psClearAll);

  // ── Pro Guides controls ──
  $("#pgSearch").addEventListener("input", (e) => {
    pg.q = e.target.value;
    renderGuidesGrid();
  });
  $("#pgClear").addEventListener("click", pgClearAll);
  $("#pgEmptyClear").addEventListener("click", pgClearAll);
  $("#pDrawerClose").addEventListener("click", closePromptDrawer);
  $("#pDrawerOverlay").addEventListener("click", closePromptDrawer);
  $("#pDrawerCopy").addEventListener("click", () => {
    if (state.promptDrawerId) psCopy(state.promptDrawerId, "pd.copied");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closePromptDrawer();
      closeDrawer();
    }
  });
}

async function init() {
  try {
    const savedLang = localStorage.getItem(STORAGE.lang);
    if (savedLang === "ko" || savedLang === "en") state.lang = savedLang;
  } catch (e) {}
  loadFavs();
  try {
    const savedView = localStorage.getItem(STORAGE.view);
    if (savedView === "compact" || savedView === "grid") state.view = savedView;
  } catch (e) {}

  const res = await fetch("data/catalog.json");
  state.data = await res.json();
  try {
    const pres = await fetch("data/prompts.json");
    if (pres.ok) state.prompts = await pres.json();
  } catch (e) {
    state.prompts = null;
  }
  try {
    const gres = await fetch("data/guides.json");
    if (gres.ok) state.guides = await gres.json();
  } catch (e) {
    state.guides = null;
  }

  $$(".view-btn").forEach((x) => {
    const on = x.dataset.view === state.view;
    x.classList.toggle("is-active", on);
    x.setAttribute("aria-pressed", on ? "true" : "false");
  });

  applyI18n();
  renderKPI();
  renderCatCards();
  renderStudio();
  renderSection();
  bindEvents();
  V8.boot();
  document.documentElement.dataset.ready = "true";
}
init();
