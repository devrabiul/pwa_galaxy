---
name: PWA Galaxy Project Context
description: Core facts about the pwa_galaxy project — stack, structure, and current build phase
type: project
---

Production-ready React PWA template project at `/Applications/MAMP/htdocs/projects/pwa_galaxy`.

**Why:** Reusable SaaS/dashboard starter that demonstrates clean architecture, auth, i18n, FCM, file upload, and PWA all in one template.

**How to apply:** Use this context when the user asks about the project stack, file locations, or next implementation steps.

Stack: React 19 + Vite 8 + TypeScript 6 + Tailwind CSS v4 + React Router DOM v7 + Zustand v5 + Axios + React Hook Form + Zod + react-i18next + Firebase v12 + vite-plugin-pwa.

Implementation steps tracked in `plan.md` at project root. Step 1 (Vite scaffold + dependency install) is complete. Step 2 (Tailwind config) is next.

Key directories (once built):
- `src/features/` — feature slices (auth, user, dashboard, notification, firebase, i18n, social-auth, upload)
- `src/store/` — Zustand stores: authStore, uiStore, notificationStore
- `src/lib/axios.ts` — Axios instance with interceptors
- `src/routes/` — central route config with PrivateRoute / PublicRoute
- `src/components/ui|layout|common/` — reusable component layers
