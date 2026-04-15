# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
bun install           # Install dependencies (uses bun package manager)
bun run dev           # Start Next.js dev server with Turbopack
bun run build         # Production build
bun run start         # Run production server
bun run lint          # ESLint with Next.js config
```

Image optimization scripts (require R2 credentials):
```bash
bun run optimize-images   # Optimize images with sharp (scripts/optimize-images.ts)
bun run upload-images     # Upload to Cloudflare R2 (scripts/upload-to-r2.ts)
bun run sync-image-sizes  # Write lib/image-sizes.json from optimized assets
bun run prebuild:images   # Runs optimize-images && upload-images
```

Cloudflare Workers (OpenNext):
```bash
bun run build:worker      # Build Cloudflare worker via @opennextjs/cloudflare
bun run preview           # Preview worker locally
bun run deploy            # Deploy to Cloudflare
```

Bundle analysis: `ANALYZE=true bun run build` (wired via `@next/bundle-analyzer` in `next.config.ts`).

## Architecture Overview

### Framework & Stack
- **Next.js 16** (App Router, `output: "standalone"`, React Compiler enabled), React 19, TypeScript (strict, but `typescript.ignoreBuildErrors: true` in `next.config.ts` — lint/type locally, CI won't catch type errors)
- **Bun** as package manager (v1.3.6+)
- **TailwindCSS 4** + HeroUI component library
- **Zustand** for client state, **SWR** for data fetching, **React Hook Form + Yup** for forms
- **next-intl** for i18n (12 locales: en, es, ae, de, fr, it, ja, pl, pt, ru, zh, da)
- **Cloudflare Workers** deployment via `@opennextjs/cloudflare` (`open-next.config.ts`, `wrangler.jsonc`)

### Top-Level Structure (no `src/` — everything at project root)

```
├── app/                       # Next.js App Router (routes only)
│   ├── [locale]/
│   │   ├── layout.tsx         # Root locale layout: fonts, HeroUI, NextIntl
│   │   ├── (main)/            # Authenticated shell (layout fetches user/categories/notifications)
│   │   ├── (maintenance)/maintenance/page.tsx
│   │   └── (report)/campaign-report/page.tsx
│   ├── api/health/route.ts
│   ├── logout/route.ts, peka/route.ts
│   ├── layout.tsx, page.tsx, globals.scss, manifest.ts, robots.ts, sitemap.ts
│
├── components/
│   ├── ui/                    # Generic primitives (button, input, modal, drawer, etc.)
│   ├── layout/                # Header, Footer, SideNav, MobileNavbar, Section, ScrollRestoration
│   └── common/                # Cross-feature reusable (empty-content, error-card, faq, info, etc.)
│
├── features/                  # Domain modules (feature-oriented)
│   ├── auth/                  # AuthProvider, FingerprintProvider, OAuth strategies
│   ├── wallet/                # Deposit/Withdraw flows, fiat-deposit/withdraw services
│   ├── game/                  # GameCard/Slider/View, game/categories/providers/tags services
│   ├── profile/               # Profile widget, user/avatar/levels services
│   ├── dialogs/               # DialogsProvider, all Dialog components, dialog hooks/schemas
│   ├── promotions/            # DayPromotion (starter-pack only), Hero, JourneyBanner
│   ├── transactions/          # Transactions, BetHistory, LatestBets, RecentWins, DepositToast
│   ├── notifications/         # notifications service, toasts store, use-toasts hook
│   ├── affiliate/             # AffiliateDataProvider, use-affiliate-data
│   ├── sportsbook/            # BetbyRenderer, sports service, use-betby
│   ├── kyc/                   # KycVerificationCard, use-praxis-gate
│   ├── wheel/                 # LuckyWheel, randomizer service, use-open-wheel-spin
│   ├── cashback/, cosmic-casino/, docs/, favorites/, home/, instant50/,
│   │   onboarding/, search/, starter-pack/, tournaments/, verification/,
│   │   vip-club/, vip-club-legacy/, jackpot/
│   │
│   └── Each feature may contain: components/, hooks/, services/, stores/
│       (one file per store), actions.ts, types/, enums/, constants/,
│       validations/, schemas/, strategies/, providers/, provider.tsx,
│       modules/ (larger composite components that span multiple sub-flows)
│       (features/<feat>/components/ contains ONLY React component files/folders)
│
├── providers/                 # Global providers
│   ├── SocketProvider.tsx     # WebSocket + real-time transactions
│   ├── MainLayoutProvider.tsx # Layout-level state (sidenav, category detection)
│   ├── PwaProvider.tsx        # PWA install prompt handling
│   ├── IntlErrorHandlingProvider.tsx
│   └── index.tsx              # Composed <Providers> wrapping all (consumed by (main)/layout.tsx)
│
├── hooks/                     # Global hooks (use-viewport, use-websocket, use-swipe-*, etc.)
├── store/                     # Global Zustand stores (auth, balance, socket, side-menu, header, pwa)
├── lib/                       # Utilities, helpers, validations, base-fetch, analytics, CDN, image loaders
│   ├── base-fetch.ts          # HTTP client (consumes PUBLIC_PATTERNS from config/api)
│   ├── cached-data.ts
│   ├── services/              # Non-feature services (analytics, dictionaries, maintenance, seo, etc.)
│   ├── validations/           # Yup schemas
│   └── *.ts                   # detect-device, format-date, utm, image-loader, cdn-url, etc.
├── config/                    # Typed config + consolidated hard-coded constants
│   ├── api.ts                 # API_CONFIG, PUBLIC_PATTERNS, MAINTENANCE_TTL
│   ├── cdn.ts                 # CDN_BASE, DEFAULT_WIDTHS, FORMAT_PREFERENCE
│   ├── site.ts                # BASE_URL
│   ├── websocket.ts           # MAX_RECONNECT_ATTEMPTS
│   ├── socket-events.ts       # WebSocket message/event names
│   ├── game-events.ts         # Game lifecycle event names
│   ├── http-headers.ts        # Server-enriched header names (real-ip, real-country, etc.)
│   ├── cookie-names.ts        # Staging vs production cookie names
│   ├── routes.ts              # Named route constants
│   ├── private-routes.ts      # JWT-gated route list (middleware)
│   ├── storage-keys.ts, category-pages.ts, external-scripts.ts
│   ├── layout.ts, pwa.ts, fingerprint.ts, google.ts, host.ts, telegram.ts
│   ├── vercel.ts, types.ts
│   └── index.ts               # Barrel (consumers import from "@/config")
├── i18n/                      # next-intl routing & request config
├── styles/variables.scss
├── types/                     # Global domain types (flat) + enums/ subfolder
├── middleware.ts              # i18n + maintenance gate + mobile-redirect + JWT check
└── instrumentation.ts, instrumentation-client.ts
```

### Path Aliases (tsconfig.json)
```
@/*              → ./*
@/app/*          → ./app/*
@/providers/*    → ./providers/*
@/components/*   → ./components/*
@/features/*     → ./features/*
@/hooks/*        → ./hooks/*
@/store/*        → ./store/*
@/lib/*          → ./lib/*
@/config/*       → ./config/*
@/i18n/*         → ./i18n/*
@/types/*        → ./types/*
@/styles/*       → ./styles/*
```

### Provider Hierarchy (Main Layout)
`app/[locale]/(main)/layout.tsx` imports the composed `<Providers>` from `providers/index.tsx`, which nests:
1. **FingerprintProvider** (from `features/auth/fingerprint-provider.tsx`)
2. **SocketProvider** (from `providers/`) — passes `transactions` prop
3. **AffiliateDataProvider** (from `features/affiliate/affiliate-provider/`)
4. **DialogsProvider** (from `features/dialogs/provider.tsx`)
5. **AuthProvider** (from `features/auth/provider.tsx`) — passes `isAuthorized` prop
6. **PwaProvider** (from `providers/`)

`MainLayoutProvider` wraps `children + Footer + MobileNavbar` inside the composed providers.

### API Layer
- `lib/base-fetch.ts` handles all API calls; imports `API_CONFIG` + `PUBLIC_PATTERNS` from `@/config`
- Automatic skip-auth for public endpoints (games, categories, promotions, etc.) defined in `config/api.ts`
- Auth token read from cookies; cookie names come from `config/cookie-names.ts` (staging vs production), resolved via `lib/get-cookie-name.ts`
- Server-side requests include `real-ip`, `real-country`, `real-user-agent` headers — header name constants live in `config/http-headers.ts`
- Feature-specific services live under `features/<feat>/services/`; cross-cutting services (analytics, maintenance, seo-configurator, etc.) live under `lib/services/`

### WebSocket System
- Native WebSocket connection to `/ws` endpoint
- Observer pattern via `store/socket.ts` and `hooks/use-websocket.ts`
- Auto-reconnect with `MAX_RECONNECT_ATTEMPTS` from `config/websocket.ts`
- Event/message name constants live in `config/socket-events.ts` and `config/game-events.ts` — do NOT hard-code event name strings in components
- `providers/SocketProvider.tsx` wires transactions, notifications, balance, auth updates

### Middleware (`middleware.ts` at project root)
- `MAINTENANCE_TTL` and `API_CONFIG` imported from `@/config`
- `detectDevice` from `@/lib/detect-device`
- Maintenance gate with cached status
- Mobile-only redirect for `/game/[slug]` → `/game/[slug]/play`
- Private-route JWT validation (routes list in `config/private-routes.ts`)
- Header enrichment for server-side context

### Styling
- TailwindCSS with HeroUI theme tokens (`tailwind.config.js` scans `app/`, `components/`, `features/`, etc.)
- Global SCSS at `app/globals.scss` (imports `../tailwind.config.js`)
- Custom fonts loaded via `next/font` (Alexandria, Montserrat)

## Environment Variables

Copy `.env.example` to `.env`:
- `NEXT_PUBLIC_API_ROOT` / `NEXT_PUBLIC_API_URL` - Backend API
- `NEXT_PUBLIC_WEBSOCKET_URL` / `NEXT_PUBLIC_SOCKET_URL` - WebSocket endpoint
- `NEXT_PUBLIC_IS_STAGING` - Determines cookie prefix (staging_* vs production)
- `NEXT_PUBLIC_DOMAIN` - Site domain for SEO/metadata
- `NEXT_PUBLIC_BUILD_ID` - Cache-busts CDN image URLs
- `WAF_BYPASS_SECRET` - `X-WAF-Bypass` header for server-side fetches

## Code Conventions

### Naming
- **Folders**: kebab-case everywhere (e.g. `user-avatar/`, `game-card/`, `auth-dialog/`)
- **React component files**: PascalCase (e.g. `GameCard.tsx`, `AuthDialog.tsx`)
- **Non-component files**: kebab-case (e.g. `use-websocket.ts`, `format-date.ts`)
- **No file suffixes** — dropped `.service`, `.store`, `.interface`, `.enum`, `.type`, `.hook`, `.constant`, `.helper`, `.utils`, `.validation`, `.actions`. Kind is conveyed by the folder the file sits in.

### Organization
- `features/<feat>/components/` contains **only** React components (no types/hooks/constants mixed in)
- Types/hooks/constants that belong to a component live as flat files directly under `features/<feat>/{types,hooks,constants}/`, named after the owning component (e.g., `features/auth/types/base-auth-dialog.ts`).
- Generic primitives live under `components/ui/`; layout shell under `components/layout/`; cross-feature reusable under `components/common/`
- Global stores/hooks in top-level `store/` and `hooks/`; feature-scoped ones inside the feature

### API patterns
- Services call `baseFetch` from `@/lib/base-fetch` and return typed responses
- Zustand stores: `const useXStore = create<XState>((set) => ({...}))`
- HeroUI primitives preferred for UI
- Route pages live in `app/[locale]/(main)/<route>/page.tsx` — route-local files are minimal (page/layout/loading/error); component/hook/type code lives under a matching `features/<route>/`

### Hard-coded constants → `config/`
Any hard-coded domain, URL, timeout, retry count, storage key, magic dimension, socket/game event name, HTTP header name, cookie name, or public endpoint regex belongs in a `config/*.ts` file (infra) rather than scattered in component files. Consumers import from the `@/config` barrel.

### README.md is stale
The project-root `README.md` still describes an old `src/`-based layout (`src/app`, `src/shared*`). That structure no longer exists — the codebase has been flattened to the project root as described above. Trust this file over `README.md`.
