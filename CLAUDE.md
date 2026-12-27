# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

企业中台后台管理系统 (an enterprise admin dashboard), and a teaching/demo project for **frontend performance optimization** — the README tracks bundle-size reductions across optimization steps (route-splitting, preload, service-worker, IndexedDB cache, compression). Features go beyond normal CRUD: error stack capture with source-map reconstruction, rrweb session replay, and Web Vitals monitoring.

Stack: React 18 + TypeScript + Vite 6 + antd 5 + Tailwind CSS 4 + zustand + react-router-dom 7 (hash routing) + axios + Dexie (IndexedDB) + echarts + rrweb + web-vitals.

## Commands

```bash
npm run dev        # start Vite dev server (proxies /api -> apifoxmock, see vite.config.ts)
npm run build      # production build (mode=prod)
npm run qa         # QA build (mode=qa)
npm run preview    # serve dist/ locally
npm run lint       # eslint (TS/React; does NOT type-check)
npm run nginx      # copy dist/ -> /var/www/html
npm run testAliyun # wrk load test against remote host
npm run testPreview# wrk load test against local preview (port 4173)
npm run testNginx  # wrk load test against local nginx
```

Type-checking is **not** part of `build`/`lint` — Vite transpiles via SWC without checking. Run it explicitly:

```bash
npx tsc -b     # project-references build, the real type-check
```

Note: `npx tsc --noEmit` on the root tsconfig does **nothing** (solution-style config with `files: []` + references). `npx tsc -b` is the correct command, and it currently reports pre-existing errors in `src/api/index.ts` (type imports under `verbatimModuleSyntax`).

Dependencies are managed with npm (`package-lock.json` is the active lockfile; an older `pnpm-lock.yaml` also exists).

## Environment

- `.env` — dev: `VITE_BASE_URL=/api`
- `.env.prod` — full apifoxmock URL
- Build mode is selected via `--mode` (`build`/`qa` scripts); `loadEnv` in `vite.config.ts` picks the file.

## Architecture

### Routing & menu (two places to keep in sync)

- `src/router/index.tsx` — `createHashRouter`. `Layout` (src/layout) wraps child routes with `<Outlet/>`. Most views are `lazyLoad(lazy(() => import(...)))`; `dashboard` is eagerly imported. `login`, `403`, `NotFound` live outside the layout.
- `src/layout/menu/index.tsx` — the sidebar menu is **hardcoded** `items`, not derived from the API. **Adding a page requires editing both the router and this menu.** Keys are route paths.
- `AuthLoader.ts` (route loader id `layout`) fetches `getPermissionList()` → `{ menuList, buttonList }`. The menu list drives the breadcrumb (`BreadCrumb.tsx`) and path list; `buttonList` gates buttons via `components/AuthButton.tsx` (`useRouteLoaderData('layout')`).

### API & data flow

- `src/api/index.ts` — a single object with typed methods per module (users, dept, menu, roles, dashboard charts). `src/api/roleApi.ts` is a separate slice.
- `src/utils/request.ts` — axios wrapper. Response interceptor **unwraps `response.data.data`**, so API methods return the payload directly (not the axios envelope). `code === 40001` → redirect `/login`; other non-200 → antd `message.error(msg)`. Auth token is read from `localStorage` once at instance creation and sent as a `Bearer` header.
- `src/types/api.ts` — all API request/response interfaces (`IUser`, `IMenu`, `IDept`, `IReportData`, …).
- `src/utils/storage.ts` — JSON localStorage helper. Login stores `token`; logout removes it.

### State & caching

- `src/store/index.ts` — zustand store: `collapsed`, `isDark`, `currentMenu`, `userInfo`, `errorStack`, `vitals` + updaters. `useStore.getState()` is used outside React (e.g. error handler, Web Vitals callbacks).
- `src/db/index.ts` — Dexie DB `dashboard-db` with a `chartCache` table; `getCachedData(key, fetcher, force?)` is a cache-first helper the dashboard charts use.

### Theming

- CSS variables in `src/index.css` (`--dark-*`) toggle via the `.dark` class; antd uses `ConfigProvider` with `theme.darkAlgorithm`/`defaultAlgorithm` based on store `isDark`. Layout/header/menu use the CSS vars, not antd tokens.

### Performance & error-monitoring features

- `vite.config.ts` is the performance core: `manualChunks` (echarts / antd / react / vendor), route-based lazy loading, `VitePWA` (precaches only the antd chunk), brotli compression, `customPreloadPlugin` (prefetch `user`/`role`/`dept`), `staticFilehashPlugin`, `visualizer` (opens the bundle report on build), `Inspect`.
- `src/utils/record.ts` — rrweb session recording with a rolling 8-second buffer (`getReplayEvents()` returns the window and resets). `main.tsx` starts recording and, on `window.onerror`, parses the stack (`error-stack-parser`) and stores it plus the replay events into the store.
- `src/utils/source.ts` — source-map reconstruction (`source-map-js`) from a stack frame; `src/views/source/index.tsx` ("错误回溯") renders the error stack, reconstructed source with the failing line, and an rrweb replay player.
- `src/utils/vitals.ts` + `src/views/monitor/index.tsx` — Web Vitals (`onFCP`/`onLCP`/`onCLS`/`onINP`) collected into the store at app start; the monitor page renders the four metrics with rating tags. FCP/LCP/CLS are one-shot page-load values; INP uses `reportAllChanges` and updates as the user interacts.

### Hooks & utilities

- `src/hooks/useHistory.ts` — hand-rolled history (push/replace via `history.pushState` + synthetic `popstate`).
- `src/hooks/useStorage.ts` — localStorage synced with `useSyncExternalStore`.
- `src/hooks/useCharts.ts` — echarts init helper (note: the dashboard uses its own `components/...`/`views/dashboard/Chart.tsx` wrapper instead).
- `src/utils/index.ts` — misc helpers (`formatDateToChinese`, `getMenuPath`, `findTreeNode`, etc.).

## Conventions & gotchas

- `verbatimModuleSyntax: true` — type-only imports **must** use `import type`. Several existing files violate this (e.g. `src/api/index.ts`); don't introduce more.
- `react-hooks/exhaustive-deps` is disabled in eslint, and `@typescript-eslint/no-unused-vars`/`no-explicit-any` are off.
- Comments are often in Chinese; match the surrounding style when adding new code.
- The API is mocked via apifox (`接口.json` holds the spec); there is no real backend.
