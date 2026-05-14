# PWA Galaxy — Production-Ready React PWA Template

## Overview

A fully featured, scalable React PWA template designed for SaaS, dashboards, and modern web
applications. Built with a strict layered architecture ensuring separation of concerns, easy
backend swapping, and team scalability.

---

## 📐 Design Rules — Mobile App Style (MANDATORY)

These rules govern every UI decision in this project. The app must feel like a **native iOS/Android app**, not a website.

### Shell
- `#root` is the phone shell: `max-width: 430px`, `height: 100dvh`, centered, `overflow: hidden`.
- `body` background is a dark gradient — acts as the "desktop wallpaper" around the phone frame.
- On real mobile devices the shell fills the full screen. On desktop it shows as a phone in the center.
- All "fixed" elements (header, bottom nav, toasts) must be scoped **inside** the `#root` shell using `position: absolute` (via portal into `#root`) or flex layout. Never use `position: fixed` for in-app chrome.

### Navigation
- **NO sidebar.** Sidebars are a web concept.
- Navigation is done via a **BottomNav** tab bar (fixed at the bottom, 64px).
- Top chrome is an **AppHeader** (56px), not a navbar. It shows: back arrow (sub-pages) or app icon (root pages), centered page title, icon-only action buttons.
- Back navigation uses `navigate(-1)`, no breadcrumbs.

### Layout
- DashboardLayout: `flex-col` with `AppHeader (shrink-0) → scrollable main (flex-1, overflow-y-auto) → BottomNav (shrink-0)`.
- AuthLayout: top bar with logo + controls, then scrollable form area below.
- LandingPage: fully scrollable, no chrome.

### Visual Style
- **Cards**: Full-width sections with `rounded-2xl` or `rounded-3xl`, white/dark backgrounds, subtle ring borders.
- **Buttons**: Large touch targets (`h-14`, `rounded-2xl` for primary CTAs). Minimum 44px tap targets everywhere.
- **Typography**: Page titles 18–22px bold/black. Body 14px. Captions 12px. No large web-style h1 headings inside app pages.
- **Spacing**: Horizontal padding `px-4` or `px-5` consistently. Section gaps `mt-5`.
- **Active states**: `active:scale-95 transition-transform` on all tappable elements.
- **Section headers**: Small uppercase, letter-spaced, slate-400 (`text-xs font-bold uppercase tracking-widest`).
- **List items**: Icon + label + right chevron or value — like iOS Settings rows.
- **Gradients**: Use on hero banners (profile, dashboard greeting). Indigo/primary gradient.
- **Emojis**: Used as visual icons inside app pages for warmth and mobile-app feel.

### What to Avoid
- No sidebar, no horizontal nav bars, no breadcrumbs.
- No large centered cards with margins (typical web layout) — use full-width sections instead.
- No `min-h-screen` — the app is always exactly `100dvh`, no more.
- No `position: fixed` for anything — use flex layout to pin elements.
- No traditional web footers inside the app shell.
- No hover-only interactions — every interactive element needs an active/pressed state.

---

## Tech Stack

| Layer            | Technology                                  |
|------------------|---------------------------------------------|
| Framework        | React 19 + Vite 8 + TypeScript 6            |
| Routing          | React Router DOM v7                         |
| State Management | Zustand v5                                  |
| HTTP Client      | Axios v1                                    |
| Styling          | Tailwind CSS v4                             |
| Forms/Validation | React Hook Form v7 + Zod v4                 |
| i18n             | react-i18next + i18next                     |
| Push Notify      | Firebase v12 (FCM)                          |
| PWA              | vite-plugin-pwa + Workbox                   |
| Code Quality     | ESLint 10 + Prettier 3                      |

---

## Project Structure

```
src/
├── app/                     # App entry, providers, global setup
│   ├── App.tsx
│   └── providers.tsx        # Wraps all context/store providers
│
├── assets/                  # Static assets (images, icons, fonts)
│
├── components/
│   ├── ui/                  # Primitive UI atoms
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   ├── Toast.tsx
│   │   └── Loader.tsx
│   ├── layout/              # Page shells & navigation chrome
│   │   ├── AuthLayout.tsx
│   │   ├── DashboardLayout.tsx
│   │   ├── Navbar.tsx
│   │   └── Sidebar.tsx
│   └── common/              # Shared composite components
│       ├── FormWrapper.tsx
│       ├── LanguageSwitcher.tsx
│       ├── AvatarUploader.tsx
│       └── SkeletonCard.tsx
│
├── features/
│   ├── auth/                # Login, Register, Forgot/Reset password
│   │   ├── components/
│   │   ├── hooks/           # useAuth, useRegister
│   │   ├── services/        # authService.ts
│   │   └── schemas/         # Zod schemas
│   ├── user/                # Profile view & update
│   │   ├── components/
│   │   ├── hooks/
│   │   └── services/
│   ├── dashboard/           # Dashboard widgets & stats
│   │   └── components/
│   ├── notification/        # In-app toast + panel system
│   │   ├── components/
│   │   │   ├── ToastContainer.tsx
│   │   │   └── NotificationPanel.tsx
│   │   └── hooks/
│   │       └── useNotification.ts
│   ├── firebase/            # FCM push notifications
│   │   ├── firebase.ts      # Firebase config (env vars)
│   │   └── useFCM.ts
│   ├── i18n/                # Multi-language setup
│   │   ├── i18n.ts
│   │   └── locales/
│   │       ├── en/common.json
│   │       └── bn/common.json
│   ├── social-auth/         # Google / Facebook login
│   │   ├── hooks/
│   │   │   ├── useGoogleAuth.ts
│   │   │   └── useFacebookAuth.ts
│   │   └── components/
│   │       └── SocialLoginButtons.tsx
│   └── upload/              # File/image upload
│       ├── hooks/
│       │   └── useFileUpload.ts
│       └── services/
│           └── uploadService.ts
│
├── hooks/                   # Shared global hooks
│   ├── useOnlineStatus.ts
│   └── useTheme.ts
│
├── lib/                     # Third-party library wrappers
│   └── axios.ts             # Axios instance + interceptors
│
├── pages/                   # Route-level page components
│   ├── LandingPage.tsx
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   ├── ForgotPasswordPage.tsx
│   ├── ResetPasswordPage.tsx
│   ├── DashboardPage.tsx
│   ├── ProfilePage.tsx
│   ├── ProfileUpdatePage.tsx
│   └── NotFoundPage.tsx
│
├── routes/                  # Routing config
│   ├── index.tsx            # Root router
│   ├── PublicRoute.tsx      # Redirect if authenticated
│   └── PrivateRoute.tsx     # Redirect if not authenticated
│
├── services/                # Shared/cross-feature API calls
│   └── mockApi.ts           # Mock endpoints (dev only)
│
├── store/                   # Zustand stores
│   ├── authStore.ts
│   ├── uiStore.ts
│   └── notificationStore.ts
│
├── types/                   # Global TypeScript types
│   ├── auth.types.ts
│   ├── user.types.ts
│   └── api.types.ts
│
└── utils/                   # Pure utility functions
    ├── cn.ts                # Tailwind class merger (clsx + tailwind-merge)
    ├── storage.ts           # localStorage helpers
    └── errorHandler.ts      # Global error normalizer
```

---

## Pages

| Page              | Route                   | Access   | Layout          |
|-------------------|-------------------------|----------|-----------------|
| Landing           | `/`                     | Public   | Minimal         |
| Login             | `/login`                | Public   | AuthLayout      |
| Register          | `/register`             | Public   | AuthLayout      |
| Forgot Password   | `/forgot-password`      | Public   | AuthLayout      |
| Reset Password    | `/reset-password`       | Public   | AuthLayout      |
| Dashboard         | `/dashboard`            | Private  | DashboardLayout |
| Profile           | `/profile`              | Private  | DashboardLayout |
| Profile Update    | `/profile/edit`         | Private  | DashboardLayout |
| 404               | `*`                     | Public   | Minimal         |

---

## Feature Breakdown

### 1. Authentication System

- JWT-based (mock API first, real API drop-in ready)
- Login / Register / Logout
- Auto-login from stored token on app boot
- Refresh token simulation in Axios interceptor
- Token stored in `localStorage` with memory fallback
- Zod-validated forms via React Hook Form
- `authStore` (Zustand): `user`, `token`, `isAuthenticated`, `login()`, `logout()`

### 2. Route System

- Central route config in `routes/index.tsx`
- `PublicRoute` — redirects authenticated users away from auth pages
- `PrivateRoute` — redirects unauthenticated users to login
- Role-based access: `admin` / `user` guard prop on `PrivateRoute`
- All pages lazy-loaded with `React.lazy` + `Suspense`
- Layouts: `AuthLayout`, `DashboardLayout`

### 3. API Layer

- Single Axios instance in `lib/axios.ts`
- Request interceptor: attaches `Authorization: Bearer <token>`
- Response interceptor: catches 401, attempts token refresh; on failure → logout
- All API calls live in feature `services/` — never in components
- `mockApi.ts`: fake endpoints for `login`, `register`, `logout`, `profile GET/UPDATE`

### 4. State Management (Zustand)

| Store               | State                                          | Actions                          |
|---------------------|------------------------------------------------|----------------------------------|
| `authStore`         | `user`, `token`, `isAuthenticated`, `loading`  | `login`, `logout`, `setUser`     |
| `uiStore`           | `theme`, `sidebarOpen`, `globalLoading`        | `toggleTheme`, `toggleSidebar`   |
| `notificationStore` | `notifications[]`, `queue[]`                  | `add`, `remove`, `clear`         |

### 5. Notification System (In-App)

- `ToastContainer` renders top-right stack
- Types: `success | error | warning | info`
- Each toast: icon, message, auto-dismiss timer (configurable), manual close button
- Queue system prevents overflow — max 5 visible at a time
- `useNotification()` hook exposes `notify.success()`, `notify.error()`, etc.
- Global access: call from anywhere without prop drilling

### 6. Firebase Push Notifications (FCM)

- Firebase config from `.env` variables (`VITE_FIREBASE_*`)
- `useFCM()` hook:
  1. Requests browser notification permission
  2. Generates FCM registration token
  3. Saves token to backend/store
- Foreground messages → routed to in-app toast via `notificationStore`
- Background messages → handled in extended PWA service worker
- Service worker: listens to `push` events, shows OS-level notification with title/body/icon

### 7. Multi-Language (i18n)

- Default language: **English** (`en`)
- Second language: **Bangla** (`bn`)
- Architecture supports unlimited additional languages
- Language persisted in `localStorage` via `i18next-browser-languagedetector`
- `LanguageSwitcher` component in Navbar
- Translation keys cover: navbar, forms, buttons, validation errors
- Lazy loads locale JSON files via `i18next-http-backend`

### 8. Social Login

- UI: "Continue with Google" + "Continue with Facebook" buttons
- `useGoogleAuth()` and `useFacebookAuth()` hooks (mock flow today)
- Architecture: hook calls `socialAuthService` → normalises response → updates `authStore`
- Real OAuth drop-in: replace service internals without touching UI or store

### 9. File Upload System

- `AvatarUploader` component: avatar preview + drag-and-drop zone
- Validation: `jpg/png` only, max **2 MB**
- Upload flow: UI → `useFileUpload()` hook → `uploadService.ts` → API
- Progress bar during upload
- Preview shown immediately via `FileReader` (before upload completes)

### 10. PWA Features

- `vite-plugin-pwa` generates `manifest.json` + Workbox service worker
- App installable on desktop & mobile
- Offline: Workbox caches shell + static assets; custom offline fallback page shown
- `useOnlineStatus()` hook drives offline detection banner in UI
- Extended service worker handles FCM background push events

---

## Reusable Components

| Component          | Description                                          |
|--------------------|------------------------------------------------------|
| `Button`           | Variants: primary, secondary, ghost, danger; sizes   |
| `Input`            | Controlled + uncontrolled, error state, label        |
| `FormWrapper`      | React Hook Form context wrapper with error display   |
| `Modal`            | Accessible dialog with backdrop, close on Esc        |
| `Toast`            | Individual toast card (icon, message, close, timer)  |
| `Loader`           | Spinner + fullscreen overlay variant                 |
| `Navbar`           | Logo, nav links, theme toggle, language switcher     |
| `Sidebar`          | Collapsible; active link highlight; role-aware items |
| `LanguageSwitcher` | Dropdown to switch and persist locale                |
| `AvatarUploader`   | Drag-drop image upload with preview                  |
| `SkeletonCard`     | Animated skeleton placeholder for loading states    |

---

## UI/UX Requirements

- Tailwind CSS v4 — utility-first, mobile-first responsive design
- Dark / Light mode toggle persisted in `uiStore` + `localStorage`
- Consistent spacing, typography, and color scales via Tailwind config
- Accessible: keyboard navigable, ARIA labels on interactive elements
- Global loading bar (top progress bar) on route transitions and API calls
- Offline detection banner (yellow strip) when network drops

---

## Forms (React Hook Form + Zod)

| Form            | Fields                                           | Schema file              |
|-----------------|--------------------------------------------------|--------------------------|
| Login           | email, password                                  | `auth/schemas/login.ts`  |
| Register        | name, email, password, confirmPassword           | `auth/schemas/register.ts` |
| Profile Update  | name, bio, avatar                                | `user/schemas/profile.ts`  |

---

## Environment Variables (`.env`)

```
VITE_API_BASE_URL=http://localhost:3000/api
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_VAPID_KEY=
```

---

## Implementation Order

| Step | Task                                      | Status  |
|------|-------------------------------------------|---------|
| 1    | Initialize Vite + React + TypeScript      | ✅ Done  |
| 2    | Install & configure Tailwind CSS v4       | ✅ Done  |
| 3    | Setup routing & layouts                   | ✅ Done  |
| 4    | Build reusable UI components              | ✅ Done  |
| 5    | Setup Zustand stores                      | ✅ Done  |
| 6    | Build Axios API layer + mock API          | ✅ Done  |
| 7    | Implement authentication (forms + logic)  | ✅ Done  |
| 8    | Add protected & role-based routes         | ✅ Done  |
| 9    | Build notification system (toast + panel) | ✅ Done  |
| 10   | Integrate Firebase FCM push notifications | ✅ Done  |
| 11   | Setup i18n multi-language support         | ✅ Done  |
| 12   | Add social login UI + hooks               | ✅ Done  |
| 13   | Implement file upload system              | ✅ Done  |
| 14   | Add PWA support (manifest + service worker)| ✅ Done |
| 15   | Polish: error boundary, loaders, offline  | ✅ Done  |

---

## Auth Flow

```
App Boot
  └─ authStore.init()
       ├─ Read token from localStorage
       ├─ Token found → validate via /profile GET → setUser()
       └─ Token missing/invalid → clear auth state

Login
  └─ LoginPage submits form → authService.login(email, pass)
       ├─ POST /auth/login → { token, refreshToken, user }
       ├─ Store tokens in localStorage
       └─ authStore.login() → redirect to /dashboard

Protected Navigation
  └─ PrivateRoute checks authStore.isAuthenticated
       ├─ true  → render children
       └─ false → <Navigate to="/login" />

401 Response (Axios interceptor)
  └─ Try POST /auth/refresh with refreshToken
       ├─ Success → update token → retry original request
       └─ Failure → authStore.logout() → redirect to /login
```

---

## Connecting a Real Backend

1. Set `VITE_API_BASE_URL` in `.env` to your real API URL
2. Replace functions in `services/mockApi.ts` with real endpoint paths
3. Ensure your API returns `{ token, refreshToken, user }` on login — or adapt `authService.ts`
4. Wire Firebase VAPID key and save FCM tokens to your user profile endpoint
5. Social auth: implement provider-specific OAuth in `social-auth/` service files

---

## Scripts

```bash
npm run dev        # Start dev server
npm run build      # Production build (TypeScript check + Vite)
npm run preview    # Preview production build locally
npm run lint       # ESLint check
```
