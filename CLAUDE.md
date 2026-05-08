# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start Vite dev server with HMR
npm run build      # Type-check then build (tsc -b && vite build)
npm run lint       # Run ESLint
npm run preview    # Preview production build
npx vitest         # Run all tests
npx vitest run src/path/to/file.test.tsx  # Run a single test file
```

## Architecture

**Stack:** React 19 + TypeScript + Vite + Tailwind CSS. The app is named "SoundRoom" — a music rehearsal room booking platform.

**Page structure:** Feature pages live under `src/pages/<page-name>/` and are self-contained with their own subdirectories:
- `api/` — Axios instances scoped to that page's backend endpoints
- `hooks/` — Async data-fetching functions that call the API layer (previously named `actions/`)
- `components/` — React components for that page (tests co-located as `*.test.tsx`)
- `layouts/` — Layout wrapper components
- `interfaces/` — TypeScript interfaces for that page's data models
- `utils/` — Page-scoped helpers (e.g., image URL builders)

**Global shared components** live in `src/components/` (Navbar, Footer, CorporateIcon). Global directories `src/context/`, `src/hooks/`, `src/services/`, `src/utils/` are reserved for cross-page concerns and are currently empty.

**API layer:** `src/pages/home/api/rooms-public.api.ts` creates an Axios instance with base URL `http://localhost/api`. There are no `.env` files — the base URL is hardcoded. Image assets are served from `http://localhost/storage/{path}`; the `salaImage()` utility in `home/utils/` handles this conversion from relative paths returned by the API.

**Routing:** Uses `react-router-dom` with routes defined in `src/App.tsx`. Two routes: `/` (home, lists rooms) and `/:sala` (room detail, uses the room's `slug` field).

**Data model:** The API wraps responses in pagination metadata (`SalasPublic → Salas → data[]`). Core entities are `PublicSala` (rooms with id, name, photo, price, slug, equipment list) and `EquiposSala` (equipment items with id, name, image, status), defined in `src/pages/home/interfaces/public-sala.interface.ts`. Global types (e.g., `Auth`) live in `src/types.ts`.

**Testing:** Vitest + @testing-library/react. Tests use `vi.mock()` for API mocking and factory functions (e.g., `createSalaMock()`) to generate test data. No separate Vitest config file — configured via Vite plugin.

**TypeScript:** Strict mode enabled, `noUnusedLocals` and `noUnusedParameters` enforced — unused variables will cause build failures.
