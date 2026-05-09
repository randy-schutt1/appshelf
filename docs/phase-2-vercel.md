# Phase 2 — GitHub + Vercel deployment

Stub. Not implemented in Phase 1.

## Prerequisites the user must do once

1. Generate a Vercel personal access token at https://vercel.com/account/tokens
2. Register a GitHub OAuth App at https://github.com/settings/developers
   - Authorization callback URL: `https://<appshelf-domain>/auth/github/callback`
3. Set `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, and (per-user) Vercel token in env

## What to build

- `/settings/integrations` — paste Vercel token, store encrypted in `vercel_tokens` table (use Supabase Vault / pgsodium)
- GitHub OAuth flow — exchange code → store user access token
- `/apps/new` — enable the "GitHub" branch:
  - List repos via GitHub API
  - Pick branch, framework (Next.js only for P2)
  - Set env vars
- Vercel deployment trigger:
  - `POST https://api.vercel.com/v9/projects` to create project linked to the repo
  - `POST https://api.vercel.com/v13/deployments` to deploy
  - Poll status, store in `deployments` table
- Show logs on detail page Deploy tab
- Redeploy button

## Constraints

- **Next.js only** in Phase 2. Other frameworks land later.
- No monorepo support.
- Env vars stored via Supabase Vault, never displayed after save (only key list shown).
