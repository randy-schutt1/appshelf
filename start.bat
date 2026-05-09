@echo off
cd /d "%~dp0"
if not exist .env.local (
  echo [appshelf] .env.local missing - copy .env.local.example and fill in Supabase keys.
  exit /b 1
)
if not exist node_modules (
  call npm install
)
call npm run dev -- -p 3009 -H 127.0.0.1
