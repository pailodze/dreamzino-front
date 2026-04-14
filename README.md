# mybc.game Frontend

Modern crypto casino frontend built with Next.js 15 (App Router) and React 19. The project is fully localized, PWA-enabled, and backed by a modular provider architecture that handles sockets, affiliate data, dialogs, toasts, and layout state.

## Tech Stack & Key Libraries
- **Framework**: Next.js 15 (standalone output, Turbopack dev server)
- **UI**: HeroUI component suite, TailwindCSS, custom SCSS, next/font (Montserrat, Luckiest Guy, Inter)
- **State/Data**: Zustand stores, SWR, React Hook Form, Next Intl, Socket.IO client
- **Utilities**: dayjs, DOMPurify, query-string, jwt, next-pwa
- **Tooling**: TypeScript (strict), ESLint 9, Tailwind/PostCSS, Dockerfile for container builds

## Environment Configuration
Values are loaded via `dotenv` in `src/config/config.ts` and re-exposed in `next.config.ts` for the browser runtime.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_API_ROOT` | REST API base URL |
| `NEXT_PUBLIC_WEBSOCKET_URL` | Socket.IO endpoint |
| `NEXT_PUBLIC_DOMAIN` / `NEXT_PUBLIC_WEBSITE_HOSTNAME` | Hostname metadata for SEO & sharing |
| `NEXT_PUBLIC_VERCEL_ENV` / `NEXT_PUBLIC_IS_STAGING` | Environment detection and cookie names |
| `NEXT_PUBLIC_API_URL` / `NEXT_PUBLIC_SOCKET_URL` | Client-side API/socket URLs exposed via Next config |
| `NEXT_PUBLIC_TELEGRAM_BOT_ID` | Telegram bot integration |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | Google OAuth |

## Prerequisites

- Bun v1.3.6+

## Quick Start (Frontend Developer)

Connect to the **staging backend** — no local BE setup needed.

```bash
cp .env.example .env
bun install
bun run dev
```

Open http://localhost:3000. The `.env.example` is pre-configured to use the staging API.

## Full Stack Setup

If you need to run the backend locally, copy `.env.example` and update the API URLs:

```bash
cp .env.example .env
```

Edit `.env`:

```
NEXT_PUBLIC_API_ROOT="http://localhost:8081"
NEXT_PUBLIC_API_URL="http://localhost:8081"
NEXT_PUBLIC_WEBSOCKET_URL="ws://localhost:8081"
NEXT_PUBLIC_SOCKET_URL="ws://localhost:8081"
```

Then follow the [mybc-back README](https://github.com/SuperNovaGuru/mybc-back#readme) to start `front-api` (port 8081).

```bash
bun install
bun run dev
```

## Scripts

```bash
bun run dev          # Dev server with Turbopack (http://localhost:3000)
bun run build        # Production build
bun run start        # Run production server
bun run lint         # ESLint

```

Locale detection & routing are handled automatically via `src/middleware.ts` + `next-intl`.

## Project Structure
```text
mybc-front/
├── Dockerfile                # Production image definition (Node 18 distroless runtime)
├── next.config.ts            # next-intl + next-pwa wrapper, env passthrough
├── package.json / lock       # Scripts + dependencies
├── tailwind.config.js        # Theme (HeroUI tokens + custom colors)
├── tsconfig.json             # TS paths (@/* -> src/*), strict compile options
├── eslint.config.mjs         # Flat ESLint config
├── public/                   # Static assets (icons, manifest, images)
├── messages/                 # Locale dictionaries (12 locales)
├── script.js                 # Ancillary script (legacy helper, kept for reference)
├── src/
│   ├── app/                  # Next.js App Router tree
│   │   ├── [locale]/         # Locale-aware routes (next-intl)
│   │   │   ├── layout.tsx    # Global fonts, providers, SEO metadata loader
│   │   │   ├── (main)/       # Authenticated shell (SideNav, Header, providers)
│   │   │   │   ├── (casino)/             # Casino-specific lobby, favorites, category routes
│   │   │   │   ├── account/              # Wallet, profile, KYC, settings flows
│   │   │   │   ├── affiliate/            # Affiliate dashboards & tracking
│   │   │   │   ├── games/, game/, category/  # Dynamic slot/game views
│   │   │   │   ├── promotions/, bonus/, tournaments/, vip/, welcome-pack/
│   │   │   │   ├── informational pages (terms, aml-policy, responsible gambling, provably-fair)
│   │   │   │   ├── marketing utilities (home-categories, level-up, test-promotion, providers)
│   │   │   │   └── shared components/    # Layout widgets reusable across (main)
│   │   │   ├── home/, reset-password/, verify-email/, country-restricted/, style-guide/
│   │   │   ├── error.tsx / not-found.tsx # Route-level handlers
│   │   ├── logout/             # Server action clearing auth cookies
│   │   ├── peka/, sitemap.xml/  # Ancillary routes (minigames, sitemap)
│   ├── config/                 # Typed config builders (API, host, telegram, google)
│   ├── i18n/                   # next-intl routing + loaders
│   ├── middleware.ts           # Locale detection, auth gate for PRIVATE_ROUTES, header enrichment
│   ├── shared/                 # Legacy utilities/components (kept for potential reuse; not active)
│   ├── sharedv2/               # Previous-gen UI/system modules (providers, services, hooks)
│   └── sharedv3/               # Current-gen UI elements (Header, Buttons, stats widgets)
└── README.md                   # Architecture & workflow notes (this file)
```

### `src/app` Highlights
- **`[locale]/layout.tsx`** loads fonts, HeroUI, ToastProvider, NextIntl, and CookiePolicy. It also fetches dynamic SEO metadata via `seoConfiguratorService` unless the path is in the `NO_META_UPDATE_URLS` allowlist.
- **`[locale]/(main)/layout.tsx`** is the authenticated shell. It eagerly fetches user, bonuses, categories, and pending deposits server-side, then wires providers: `SocketProvider`, `AffiliateDataProvider`, `DialogsProvider`, `ToastsProvider`, `PwaProvider`, and renders the new `sharedv3` `Header` plus the legacy `SideNav`. Footer & mobile nav are present but currently commented out.
- **Route groups** follow business domains (casino, sports, marketing, compliance, auth recovery). Each folder contains its own `page.tsx`, loaders, and local components under `(main)/components` for reuse.

### `src/config`
Strongly typed config objects (`API_CONFIG`, `HOST_CONFIG`, `TELEGRAM_CONFIG`, `GOOGLE_CONFIG`) centralize env parsing so both server and client modules can pull consistent settings.

### `src/shared*`
- `shared/` and `sharedv2/` are legacy/experimental modules retained for reference (per product direction) and include services, constants, providers, hooks, and styles. They should be treated as read-only unless explicitly reactivated.
- `sharedv3/` hosts the current UI revamp (e.g., `components/Header`, `Button`, `BiggestWinnersToday`, `RecentWins`), intended for new work.

### Internationalization & Middleware
- `src/i18n/routing.ts` registers locales (`en`, `es`, `ae`, `de`, `fr`, `it`, `ja`, `pl`, `pt`, `ru`, `zh`, `da`).
- `src/middleware.ts` composes `next-intl` middleware with auth guards (JWT cookie validation, redirect to `/` on failure) and enriches headers (`x-pathname`, IP, country, UA) so layout-level services (SEO, analytics) can access request context.

### Supporting Assets & Styling
- `public/` contains icons, manifests, and imagery leveraged by next-pwa and marketing pages.
- `tailwind.config.js` merges HeroUI tokens with custom theme values; SCSS entry point is `src/app/[locale]/globals.scss`.
- `messages/*.json` are loaded dynamically per locale in `layout.tsx`; missing files fall back gracefully.

## Workflow Notes
1. Large tasks should start with an explicit plan (tracked in this README/planning checklist) and be executed step-by-step.
2. When adding new pages or components, align them with the structure above (e.g., place casino-related features under `(main)/(casino)`, marketing promos under `(main)/promotions`, and use `sharedv3` for new shared UI).
3. Treat `shared/` & `sharedv2/` as archived; prefer `sharedv3` or new domain-specific folders unless otherwise decided.

Keeping this structure documented ensures every future ticket can reference the appropriate folder quickly and keeps the codebase organized as the product evolves.
