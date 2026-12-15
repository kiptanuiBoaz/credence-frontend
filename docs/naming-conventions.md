# Frontend Naming Conventions

This document is the source of truth for file and symbol naming in `frontend/src`. Follow it for all new code and when touching existing files.

## File Naming by Type

| File Type | Convention | Examples |
| --- | --- | --- |
| Components & Pages | `PascalCase` (matches the exported component) | `UserProfile.tsx`, `LoginButton.tsx`, `DashboardPage.tsx` |
| Custom Hooks | `camelCase` starting with `use` | `useAuth.ts`, `useFetchData.ts`, `useLocalStorage.ts` |
| Utilities & Services | `camelCase` or `kebab-case` | `formatDate.ts` or `format-date.ts`, `authService.ts` |
| Context Providers | `PascalCase` ending in `Context` | `UserAuthContext.tsx`, `ThemeContext.tsx` |
| Types & Interfaces | `PascalCase` or lowercase domain name + `.types.ts` | `User.types.ts`, `api.types.ts` |
| Tests & Stories | Match target file + `.test`/`.spec`/`.stories` | `UserProfile.test.tsx`, `LoginButton.stories.tsx` |
| CSS Modules | Match component + `.module.css` | `UserProfile.module.css` |
| Folders | `kebab-case` (all lowercase) | `components/`, `user-profile/`, `hooks/`, `utils/` |

### Next.js App Router exception

Files whose name is dictated by the Next.js App Router convention (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `template.tsx`, `default.tsx`, `route.ts`, `middleware.ts`) keep their framework-mandated lowercase name regardless of the table above. Non-reserved files inside `app/` (e.g. `Providers.tsx`) still follow the normal convention.

## Type and Interface Naming

- Type aliases are prefixed with `T`: `type TUser = { ... }`.
- Interfaces are prefixed with `I`: `interface ICreatorProfileParams { ... }`.

This prefix makes it clear at the use site whether a symbol is a `type` or an `interface`, independent of the file it lives in.

## Current layout reference

- `src/app/` — Next.js App Router routes and layouts.
- `src/components/` — components, PascalCase per the table above, grouped by feature/persona folder (`kebab-case` folder names).
- `src/hooks/queries/` — TanStack Query hooks, one hook per file, named `useX.ts`.
- `src/services/` — Axios client, auth/session helpers, and other business-logic services.
- `src/types/` — shared type declarations, named `<domain>.types.ts`.
- `src/theme/`, `src/styles/` — MUI theme configuration and global CSS.
