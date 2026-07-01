# Task 8 — Admin Panel Build

## Scope
Built the protected admin panel for the AI Homes Next.js 16 SPA. Single `/` route, hash-based client routing via `useRouter` from `@/store/router`. Admin section = `segments[1]` when `segments[0] === "admin"`. RBAC enforced client-side mirroring server `ROLE_ACCESS` map.

## Files created (16)
- `src/components/admin/admin-app.tsx` — `AdminApp` (auth gate + section routing + RBAC + lazy page imports)
- `src/components/admin/admin-login.tsx` — `AdminLogin` (split-screen premium card, demo creds hint)
- `src/components/admin/admin-layout.tsx` — `AdminLayout` (dark sidebar w/ gold active, mobile Sheet, topbar w/ user menu)
- `src/components/admin/pages/dashboard-page.tsx` — `DashboardPage`
- `src/components/admin/pages/properties-admin.tsx` — `PropertiesAdmin`
- `src/components/admin/pages/inspections-admin.tsx` — `InspectionsAdmin`
- `src/components/admin/pages/leads-admin.tsx` — `LeadsAdmin`
- `src/components/admin/pages/blog-admin.tsx` — `BlogAdmin`
- `src/components/admin/pages/testimonials-admin.tsx` — `TestimonialsAdmin`
- `src/components/admin/pages/contacts-admin.tsx` — `ContactsAdmin`
- `src/components/admin/pages/team-admin.tsx` — `TeamAdmin`
- `src/components/admin/pages/suburbs-admin.tsx` — `SuburbsAdmin`
- `src/components/admin/pages/reports-admin.tsx` — `ReportsAdmin` (recharts)
- `src/components/admin/pages/settings-admin.tsx` — `SettingsAdmin`
- `src/components/admin/pages/audit-admin.tsx` — `AuditAdmin`
- `src/components/admin/pages/customers-admin.tsx` — `CustomersAdmin`

## Key APIs consumed
- Auth: `GET /api/auth/me`, `POST /api/auth/login`, `POST /api/auth/logout`
- Admin: `/api/admin/{dashboard,properties(+[id]),inspections(+[id]),leads(+[id]),blog(+[id]),testimonials(+[id]),contacts(+[id]),agents(+[id]),suburbs(+[id]),reports,settings,audit,customers,seed}`

## Patterns
- 401 → `sessionExpired` state → "Session expired, return to login" card → `logout() + fetchMe() + navigate("admin")`.
- All fetches: `cache: "no-store"` + `<Skeleton>` loading + `sonner` toasts.
- RBAC: `SECTION_ACCESS: Record<Role, string[]>` exported from admin-app; layout filters nav by role; forbidden section → `<NoAccess/>` panel.

## Lint status
Admin files: 0 errors, 0 warnings. (2 pre-existing errors in `app-shell.tsx`/`navbar.tsx` are out of scope — not modified per task constraints.)

## Demo login
`admin@aihomes.com.au` / `admin123` → `#/admin/dashboard`.
