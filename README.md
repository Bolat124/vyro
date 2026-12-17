# VYRO — Phase 1

Responsive Kazakh/Russian creative portfolio community UI built with React, Vite, TypeScript, Tailwind CSS and React Router.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Phase 1 included
- Premium dark VYRO landing page
- Responsive desktop navigation and mobile bottom navigation
- Kazakh (default) / Russian language switcher with saved preference
- Login and registration UI (presentation only; no authentication yet)
- Responsive project, explore and feed placeholder routes

## Not implemented yet
Supabase, real registration/login, password reset, user profiles, project persistence, social interactions, messaging, notifications and admin permissions. These are intentionally deferred to later phases.

## Next step
Phase 2: configure Supabase URL and anon key through environment variables, create the profiles migration with Row Level Security, then implement real authentication and profile creation. Never put a service-role key in frontend code.
