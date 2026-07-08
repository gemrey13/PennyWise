---
inclusion: always
---

# Tech Stack

## Frontend & UI
- Framework: Next.js 16+ with App Router
- Language: TypeScript (Strict mode, no `any`)
- Styling: Tailwind CSS (Strictly no inline styles or CSS modules)
- Component Library: Shadcn UI (Radix UI primitives)
- Icons: Lucide React
- Charts: Recharts (via Shadcn chart components)

## State Management
- Global State: Zustand (For slice-based UI state, modals, gamification notifications, and local transaction caching)

## Backend & Database
- Database: Supabase (PostgreSQL)
- ORM / Client: Supabase JS Client 
- Authentication: Clerk Auth (with Google and GitHub OAuth providers)

## File Structure
- /app - Pages, routes, layouts, and server actions
- /components - Reusable UI components (Shadcn + custom components)
- /lib - Utility functions, Supabase clients, and TypeScript types
- /hooks - Custom React hooks
- /store - Zustand stores for global application state

## Code Conventions
- Use async/await exclusively. Never use `.then()` chains.
- Use named exports for all components, utilities, and stores. No default exports except for Next.js page/layout requirements.
- Always handle loading, empty, and error states gracefully in UI components.
- Keep components small and modular. Extract complex forms or charts into their own files.