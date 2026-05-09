# AppShelf — Design Doc

This doc is a frozen snapshot of the Phase 1 plan. Live plan lives in
`~/.claude/plans/build-this-mvp-if-spicy-parnas.md`.

## Goal

A private mobile-first launcher for personally-built apps. Solves: "I build small apps fast, but
I need one clean place to deploy, organize, access, and install them on my phone without the App
Store."

## Non-goals (Phase 1)

- Real auth-walling of deployed apps (Phase 4)
- GitHub repo import (Phase 2)
- Vercel deployment via API (Phase 2)
- AI spec generator (Phase 3)
- Public app marketplace, ever
- Native iOS/Android apps, ever

## Phase 1 features

1. Email/password auth (Supabase)
2. Mobile-first dashboard with search + status filter chips
3. Add app by URL (manual)
4. Icon upload (PNG/JPEG/WebP/SVG, ≤ 1 MB, resized to 512×512)
5. App detail page (Overview, PWA, Settings tabs; Deploy/Env/Spec stubbed)
6. Per-app dynamic PWA manifest
7. Add-to-Home-Screen guide with QR code
8. Archive / restore / delete

## Data model

See `supabase/migrations/0001_init.sql`. Phase 1 only reads/writes `profiles` and `apps`.
`deployments`, `app_specs`, `environment_variables` exist for forward-compat with phases 2-3.

## Known limitations

- "Private" privacy is metadata only. Deployed URLs are still reachable by anyone who knows them.
- Add-to-Home-Screen on iOS pins the *current* URL. If the app moves, re-install.
- No multi-device session handling beyond Supabase defaults.
- No rate limiting on icon upload (Supabase Storage policies + 1 MB cap are the only guards).

## Architectural decisions

- **Server actions for writes**, not API routes. Keeps the call sites typed.
- **Supabase RLS as the security model.** Every table has owner-only policies.
- **No service-role key on the client or in API routes.** All writes go through the user's session.
- **Dynamic per-app manifest** instead of static. The Add-to-Home-Screen icon comes from Supabase Storage at request time so we don't have to copy bytes.
