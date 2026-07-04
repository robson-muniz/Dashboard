<div align="center">
  <div bg-indigo-500 flex items-center justify-center rounded-2xl h-16 w-16 mb-4>
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
  </div>

  <h1>NexusAdmin</h1>

  <p><strong>Production-Grade SaaS Operations Dashboard</strong></p>

  <p>A highly performant, type-safe administration portal demonstrating real-world architectural design, state separation, and component structure for modern B2B SaaS applications.</p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js" alt="Next.js" />
    <img src="https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript" alt="TypeScript" />
    <img src="https://img.shields.io/badge/React_Query-v5-ff4154?style=flat-square&logo=reactquery" alt="React Query" />
    <img src="https://img.shields.io/badge/Zustand-v4-orange?style=flat-square" alt="Zustand" />
    <img src="https://img.shields.io/badge/TailwindCSS-v3-38bdf8?style=flat-square&logo=tailwindcss" alt="TailwindCSS" />
  </p>
</div>

<br />

> **Note to Reviewers**: This repository serves as a portfolio project designed to signal senior-level frontend engineering capabilities. It emphasizes architectural clarity, strict typing, bounded contexts, and separation of concerns over sheer feature quantity.

---

## 📖 Overview

NexusAdmin is a simulated administration console for a SaaS product. In real-world enterprise applications, administrative interfaces quickly become unmaintainable "big balls of mud" if not architected correctly.

The purpose of this project is to showcase a **feature-driven architecture** that scales. By decoupling UI components from business logic, strictly separating client vs. server state, and hiding data access behind an abstraction layer, this project demonstrates how to build a frontend that remains maintainable as a team and product grow.

---

## ✨ Key Features

### Dashboard & Analytics

- **KPI Metrics**: Real-time business metrics with trend indicators.
- **Interactive Charts**: Time-series analysis and feature usage visualizations using Recharts.
- **Activity Feed**: Timeline of system events with semantic icons and relative timestamps.

### User Management

- **Paginated Data Tables**: Efficient rendering of user records.
- **Complex Filtering**: Client-side sorting and filtering by role and status.
- **CRUD Operations**: Full create, read, update, and delete flows.

### Architecture & Engineering

- **Mock API Abstraction**: Configurable latency and error injection to genuinely exercise loading/error boundaries.
- **Form Management**: Type-safe forms with React Hook Form and Zod validation.
- **State Segregation**: Clear boundaries between server cache (TanStack Query) and client state (Zustand).

### UI/UX & Accessibility

- **Design System**: Reusable, atomic UI primitives (Buttons, Inputs, Badges, Modals).
- **Responsive Layout**: Mobile-first sidebar navigation and fluid layouts.
- **Persistent Theming**: LocalStorage-persisted Dark/Light mode toggles.
- **Feedback States**: Granular loading skeletons, empty states, and toast notifications.

---

## 🛠 Tech Stack

| Technology                  | Purpose            | Reason for Choosing                                                                                        |
| :-------------------------- | :----------------- | :--------------------------------------------------------------------------------------------------------- |
| **Next.js 14 (App Router)** | Framework          | Server Components provide excellent default performance. Route groups allow clean layout separation.       |
| **TypeScript (Strict)**     | Language           | Prevents entire classes of runtime errors. Enforces contract adherence between components and services.    |
| **TanStack Query (v5)**     | Server State       | Handles caching, deduping, background updates, and pagination out of the box.                              |
| **Zustand**                 | Client State       | Minimal boilerplate, unopinionated, and highly performant alternative to Redux for global UI/Auth state.   |
| **Tailwind CSS**            | Styling            | Utility-first styling co-locates styles with components, preventing dead CSS and enabling rapid iteration. |
| **React Hook Form + Zod**   | Forms & Validation | Highly performant uncontrolled form inputs coupled with strictly inferred TypeScript validation schemas.   |
| **Recharts**                | Data Visualization | Composable and responsive SVG charting library that integrates seamlessly with React.                      |

---

## 🏗 Architecture

The application implements a **Feature-Sliced Design (FSD) inspired architecture**.

Instead of grouping files by technical type (e.g., putting all hooks in a global `/hooks` folder and all components in a global `/components` folder), code is organized by business domain (`/features/users`, `/features/analytics`).

**Why this matters:**

1. **High Cohesion**: Everything related to the "Users" domain lives together.
2. **Low Coupling**: Feature modules expose a strict public API. They do not leak internal implementations.
3. **Refactorability**: If the "Analytics" feature needs to be extracted to a micro-frontend or completely rewritten, the blast radius is contained.

The application also strictly enforces an **API Abstraction Layer**. Components _never_ invoke `fetch` directly. They consume custom hooks (`useUsers()`), which wrap TanStack Query, which in turn calls the Service Layer (`users.service.ts`), which finally executes the HTTP request.

### Architecture Diagram

```text
[ Browser / User Interaction ]
            │
            ▼
[ Next.js App Router (Pages & Layouts) ]
            │
            ▼
[ Feature Layer (hooks, specific components) ] ◄─── (Zustand: Auth/UI State)
            │
            ▼
[ TanStack Query (Server Cache & Mutations) ]
            │
            ▼
[ Service Layer (Domain API Abstractions) ]
            │
            ▼
[ Simulated API Client (Latency/Error Injection) ]
```

---

## 📂 Folder Structure

```text
src/
├── app/                  # Next.js App Router: Routes, Pages, and Layouts
│   ├── (auth)/           # Route group for unauthenticated views (Login)
│   └── (dashboard)/      # Route group for protected application views
│
├── features/             # Business domains (Highly cohesive modules)
│   ├── analytics/        # Analytics charts and hooks
│   ├── auth/             # Authentication logic
│   ├── dashboard/        # Dashboard KPIs and activity feeds
│   └── users/            # User CRUD components, tables, and forms
│
├── components/           # Shared, domain-agnostic UI elements
│   ├── layout/           # Sidebar, Topbar, PageHeader
│   ├── ui/               # Design System: Button, Modal, Input, Badge, Table
│   └── feedback/         # Skeletons, Error Boundaries, Empty States
│
├── services/             # API Abstraction Layer
│   ├── api-client.ts     # Base fetch wrapper with artificial latency
│   └── *.service.ts      # Domain-specific API calls
│
├── store/                # Global Client State (Zustand)
│   ├── auth.store.ts     # Session and JWT token management
│   └── ui.store.ts       # Theme and sidebar preferences
│
├── lib/                  # Pure utility functions and configurations
│   ├── query-client.ts   # TanStack Query config & typed Query Key factory
│   ├── validators.ts     # Zod schemas inferred as TS types
│   └── utils.ts          # Tailwind merge, date formatting, etc.
│
└── types/                # Global TypeScript definitions
```

---

## 🔄 Data Flow

When a user submits a form to create a new record, the data flows through a strict, predictable pipeline:

```text
[ User enters data in Form ]
            │
            ▼
[ React Hook Form (Uncontrolled state capture) ]
            │
            ▼
[ Zod (Runtime schema validation & TS type narrowing) ]
            │
            ▼
[ TanStack Query (useMutation executes the request) ]
            │
            ▼
[ Service Layer (Constructs payload, handles HTTP) ]
            │
            ▼
[ API Client (Simulates network request) ]
            │
            ▼
[ TanStack Query (onSuccess: Invalidates query keys) ]
            │
            ▼
[ React components gracefully re-render with fresh cache ]
```

---

## 🧠 State Management Philosophy

A common mistake in React applications is dumping all state into a single global store (like Redux) or relying entirely on React Context. This project strictly separates state based on its lifecycle and ownership.

### React Query (Server State)

**Used for:** Users, Metrics, Analytics, Activity Feeds.
**Why:** Server data is fundamentally asynchronous, can become stale, and requires caching, deduping, and background refetching. TanStack Query treats the frontend as a cache of the backend.

### Zustand (Client State)

**Used for:** Authentication session, Theme (Dark/Light), Sidebar toggle state.
**Why:** Client state is synchronous and owned entirely by the browser. Zustand provides a localized, boilerplate-free way to manage this state and persist it to `localStorage` without unnecessarily wrapping the app in context providers.

---

## ⚖️ Engineering Decisions

### Why Next.js App Router?

While this specific MVP could be built with Vite (SPA), using Next.js App Router provides a scalable foundation for future enhancements like Server Components (RSC) and Server Actions, allowing heavy data processing to be pushed to the edge. Route Groups (`(auth)` vs `(dashboard)`) cleanly separate layouts without polluting the URL structure.

### Why React Hook Form + Zod?

Controlled inputs (e.g., `useState` for every keystroke) cause excessive re-renders, hurting performance on complex forms. React Hook Form uses uncontrolled inputs for maximum performance. Zod provides a single source of truth for validation, bridging the gap between runtime checks and compile-time TypeScript interfaces.

### Typed Query Keys Factory

Instead of manually typing query keys (`['users', 'list', page]`) across files—which is prone to typos and broken cache invalidations—this project uses a centralized Query Key Factory in `src/lib/query-client.ts`. This ensures type safety and predictable cache invalidation when mutations succeed.

---

## ⚡ Performance

- **Optimistic UI & Caching**: TanStack Query is configured with sensible `staleTime` defaults, preventing redundant network waterfalls when navigating between views.
- **Component Granularity**: Components are kept small. The Sidebar, Topbar, and Main Content are isolated, ensuring that a state change in the sidebar doesn't trigger a re-render of a heavy data table.
- **CSS Optimization**: Tailwind CSS compiles to a minimal stylesheet containing only the classes actually used in the markup.

---

## 📈 Scalability

This architecture is designed to scale to dozens of developers and hundreds of features:

- **Adding a new feature:** Create a new folder in `/features/new-feature`. Add its components, hooks, and types. It will not conflict with existing code.
- **Swapping the API:** The entire backend can be replaced (e.g., moving from REST to GraphQL) by simply updating the implementations inside `/services/`. The UI components will not need to change.

---

## 🗺 Future Roadmap

| Feature                         | Status | Description                                          |
| :------------------------------ | :----: | :--------------------------------------------------- |
| **Feature-Sliced Architecture** |   ✅   | Domain-driven module isolation                       |
| **Dark/Light Mode**             |   ✅   | Persistent theme toggling                            |
| **Mock API Layer**              |   ✅   | Simulated network latency & errors                   |
| **Authentication**              |   🚧   | Transition from mock auth to NextAuth.js / JWT       |
| **RBAC**                        |   🚧   | Role-Based Access Control on UI elements             |
| **Testing**                     |   📅   | Unit/Integration testing with Vitest & MSW           |
| **CI/CD**                       |   📅   | GitHub Actions for automated type-checking & linting |
| **Storybook**                   |   📅   | Component isolation and documentation                |

---

## 🚀 Installation & Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/robson-muniz/Dashboard.git
   cd admin-saas-dashboard
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

> **Demo Credentials:**
> Email: `admin@saas.dev`
> Password: `password`

---

## 📜 Scripts

- `npm run dev`: Starts the development server with Turbopack.
- `npm run build`: Creates an optimized production build.
- `npm run start`: Starts the production server.
- `npm run lint`: Runs ESLint to catch code issues.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
