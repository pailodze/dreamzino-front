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
bun run optimize-images   # Optimize images with sharp
bun run upload-images     # Upload to Cloudflare R2
```

## Architecture Overview

### Framework & Stack
- **Next.js 16** with App Router, React 19, TypeScript
- **Bun** as package manager (v1.3.6+)
- **TailwindCSS 4** + HeroUI component library
- **Zustand** for client state, **SWR** for data fetching
- **next-intl** for i18n (12 locales: en, es, ae, de, fr, it, ja, pl, pt, ru, zh, da)

### Key Directories

```
src/
├── app/[locale]/           # Next.js App Router with locale routing
│   ├── layout.tsx          # Root layout: fonts, HeroUI, NextIntl
│   ├── (main)/             # Authenticated shell with providers
│   │   ├── layout.tsx      # Fetches user, categories, transactions; wraps with providers
│   │   └── [routes]/       # Feature routes (game, profile, vip-club, wheel, etc.)
│   └── (maintenance)/      # Maintenance mode page
├── shared/
│   ├── api/base/           # baseFetch wrapper with caching, auth headers
│   ├── components/         # Reusable UI (Header, SideNav, Footer, MobileNavbar)
│   ├── hooks/              # Custom hooks (use-websocket, use-deposit-status-toast)
│   ├── providers/          # Context providers (Socket, Auth, Dialogs, Affiliate, PWA)
│   ├── services/           # API service modules (user, game, categories, etc.)
│   ├── stores/             # Zustand stores (auth, balance, dialogs, socket, etc.)
│   └── constants/          # Private routes, headers, enums
├── config/                 # Typed config objects (API_CONFIG, HOST_CONFIG, etc.)
├── i18n/                   # next-intl routing & request handling
└── lib/                    # Image loader, CDN URL helpers
```

### Provider Hierarchy (Main Layout)
The `(main)/layout.tsx` wraps the app in this order:
1. **SocketProvider** - WebSocket connection & real-time updates
2. **AffiliateDataProvider** - Affiliate tracking
3. **DialogsProvider** - Modal/dialog state management
4. **AuthProvider** - Authentication state
5. **PwaProvider** - PWA install prompts

### API Layer
- `baseFetch` in `src/shared/api/base/base-fetch.ts` handles all API calls
- Automatic caching for public endpoints (games, categories, promotions)
- Auth token read from cookies (staging vs production cookie names)
- Server-side requests include `real-ip`, `real-country`, `real-user-agent` headers

### WebSocket System
- Native WebSocket connection to `/ws` endpoint
- Observer pattern via `socket.store.ts` and `use-websocket` hook
- Auto-reconnect with exponential backoff (max 3 attempts)
- Ping/pong keepalive every 200s

### Middleware (`src/proxy.ts`)
- Maintenance mode detection & redirect
- Mobile redirect for game pages to `/play` subpath
- Private route protection with JWT validation
- Header enrichment for server-side context

### Styling
- TailwindCSS with HeroUI theme tokens
- Global SCSS at `src/app/globals.scss`
- Custom fonts: Montserrat, Luckiest Guy, Inter (via next/font)

## Environment Variables

Copy `.env.example` to `.env`:
- `NEXT_PUBLIC_API_ROOT` / `NEXT_PUBLIC_API_URL` - Backend API
- `NEXT_PUBLIC_WEBSOCKET_URL` / `NEXT_PUBLIC_SOCKET_URL` - WebSocket endpoint
- `NEXT_PUBLIC_IS_STAGING` - Determines cookie prefix (staging_* vs production)
- `NEXT_PUBLIC_DOMAIN` - Site domain for SEO/metadata

## Code Conventions

- Services in `shared/services/` call `baseFetch` and return typed responses
- Zustand stores use the pattern: `const useXStore = create<XState>((set) => ({...}))`
- Components use HeroUI primitives where possible
- Route pages are in `src/app/[locale]/(main)/[feature]/page.tsx`
- Locale dictionaries in `messages/*.json`
