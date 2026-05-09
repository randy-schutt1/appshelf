# AppShelf

> Your private mobile-first launcher for every app you build.

AppShelf is a personal app dashboard. Add apps you've deployed (anywhere — Vercel, Fly, Render, your own VPS), give them an icon, and install them on your phone via Add-to-Home-Screen. One clean place to organize and access the long tail of small apps you build.

**Status:** Phase 1 (manual URL apps + dashboard + PWA installer). Phases 2-4 (GitHub import, Vercel deploy API, AI spec assistant, true private auth-walling) are planned.

## Stack

- Next.js 16 (App Router) + TypeScript + Tailwind v4 + shadcn/ui
- Supabase Auth + Postgres (RLS) + Storage
- Hosted on Vercel; runs locally on port **3009** via Forge Portal launcher

## Local setup

```bash
# 1. Install deps
npm install

# 2. Create a Supabase project at https://supabase.com
#    Copy the URL + anon key into .env.local
cp .env.local.example .env.local

# 3. Apply the schema. Either:
#    a) Copy supabase/migrations/0001_init.sql into the SQL editor and run, OR
#    b) Use the Supabase CLI:
#       supabase link --project-ref <ref>
#       supabase db push

# 4. Run
./start.sh    # macOS / Linux
start.bat     # Windows
# → http://localhost:3009
```

## What's in Phase 1

- Email/password auth (sign up, log in, reset)
- Mobile-first dashboard with search + filter chips
- Add-app wizard (manual URL only)
- Per-app icon upload (resized server-side to 512×512)
- App detail page with Overview / PWA / Settings tabs
- Per-app dynamic PWA manifest at `/apps/<slug>/manifest.json`
- Add-to-Home-Screen guide with QR code
- Archive + delete

## Privacy notes (read this)

The `privacy_status` field on each app is **metadata only** in Phase 1. A "Link-only" app's deployed URL is still reachable by anyone who knows it. Phase 4 ships a real auth proxy. Don't store secrets behind unlisted apps.

## Repo layout

```
app/
  (auth)/             auth pages
  (dashboard)/        protected pages — dashboard + apps
  api/icons/upload/   sharp-resized icon upload
  apps/[slug]/manifest.json/  dynamic per-app PWA manifest
  auth/callback       supabase email-confirmation callback
components/           ui primitives (shadcn) + app components
lib/
  supabase/           ssr client/server/proxy helpers
  actions/            server actions
  db/queries.ts       typed db helpers
  types.ts
supabase/
  migrations/0001_init.sql
docs/                 design doc + phase-2 stub
```

## Roadmap

- **Phase 2:** GitHub OAuth + Vercel deployment via user-provided personal token
- **Phase 3:** Anthropic Claude AI spec generator (briefs, schemas, manifests)
- **Phase 4:** Real privacy via auth-walled proxy + invite-based sharing
