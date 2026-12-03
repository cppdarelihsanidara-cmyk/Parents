# Dar El Ihsan — Parents Portal (Parents)

Independent, production-ready Parents PWA for Dar El Ihsan (`فضاء الأولياء – دار الإحسان`, El Atteuf, Ghardaia).

## Commands
- `npm run check` — Syntax & isolation verification (verifies zero Admin-only files).
- `npm run build` — Builds clean production output in `dist/` using an explicit Parents allowlist.

## Backend
Connects to the shared Dar El Ihsan Supabase project (`cms-config.js`). Do not expose service-role keys or private secrets in frontend files.
