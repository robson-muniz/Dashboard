# NexusAdmin — Production-Grade SaaS Operations Dashboard

A highly performant, type-safe administration portal mimicking real-world architectural design, state separation, and component structure for a modern B2B SaaS system.

---

## 🏗️ Architecture & Structure

This project completely isolates domain modules to ensure high scalability:

```
src/
├── app/                          # Routing configurations & Page initializers (Next.js App Router)
├── features/                     # Component bundles, modules & custom hooks bound by business domains
├── components/                   # Framework design system primitives (reusable, decoupled UI tokens)
├── services/                     # Strict server request layer & Mock client database configurations
├── store/                        # Zustand stores (Client visual preferences and session validation)
└── lib/                          # Central utilities, mock generation seeds & validation schemas
```

### Key Highlights
- **Strict separation of concerns:** Components never fetch data directly; they interact through feature-bound custom hooks executing API abstraction service methods via TanStack Query.
- **Client vs Server State:** Zustand stores manage auth tokens and visual styles, while TanStack Query takes care of remote entity records (users, analytics, logs).
- **Type Safety:** 100% type safety in strict mode. Centralized query keys prevent cache collisions and ease invalidations.

---

## ⚙️ Tech Stack
- **Framework:** Next.js (App Router)
- **Language:** TypeScript (Strict Mode)
- **State Management:** Zustand, TanStack Query
- **Styling:** TailwindCSS
- **Visualizations:** Recharts
- **Validation:** React Hook Form + Zod

---

## 🎨 Theme Support
Visual theme selections (Dark/Light Mode toggles) are stored locally in the workspace browser `localStorage` under state slices.

---

## 🚀 Production Improvements
- Implement JWT token cookie rotation inside Next.js edge middleware.
- Configure real WebSocket listeners inside the activity streams feed hook.
- Implement server-side pagination rendering for extreme listing sizes.
- Set up unit testing using Vitest and mock service worker (MSW) layers.
