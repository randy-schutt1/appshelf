#!/bin/bash
# AppShelf — Forge Portal launcher
# Binds Next dev server to 127.0.0.1:3009
set -e
cd "$(dirname "$0")"

if [ ! -f .env.local ]; then
  echo "[appshelf] .env.local missing — copy .env.local.example and fill in Supabase keys."
  exit 1
fi

if [ ! -d node_modules ]; then
  npm install
fi

exec npm run dev -- -p 3009 -H 127.0.0.1
