# Components

This directory contains reusable UI and layout components used throughout the Apulse frontend.

## Structure

```text
components/
├── ui/
│   └── loadingState.tsx
├── layouts/
│   ├── navbar/
│   ├── sidebar/
│   ├── breadcrumb/
│   │   ├── breadcrumb.tsx
│   │   ├── breadcrumb-item.tsx
│   │   ├── breadcrumb.type.ts
│   │   └── breadcrumb-labels.ts
│   └── appLayout.tsx
└── index.ts
```

## UI Components

| Component        | Description                                                                                                |
| ---------------- | ---------------------------------------------------------------------------------------------------------- |
| `LoadingState`   | Displays a top-level loading indicator using MUI `LinearProgress`.                                         |
| `Navbar`         | Displays application branding, theme switching, profile actions, settings, and authentication actions.     |
| `Sidebar`        | Provides application navigation, collapsible behavior, responsive drawer support, and workspace selection. |
| `Breadcrumb`     | Displays the current navigation hierarchy and allows navigation to parent routes.                          |
| `AppLayout`      | Combines the Sidebar, Navbar, Breadcrumb, and page content into the application layout.                    |
| `BreadcrumbItem` | Renders an individual breadcrumb item with navigation and current-page styling.                            |

## Breadcrumb Navigation

The breadcrumb component provides route-based navigation context and allows users to navigate back to parent pages.

### Features

- Automatically updates when the route changes.
- Generates breadcrumb items from the current URL.
- Supports nested route paths.
- Supports custom breadcrumb labels.
- Makes parent breadcrumb items navigable.
- Highlights the current page.
- Supports responsive collapsing through MUI `Breadcrumbs`.
- Supports Light and Dark themes using MUI theme tokens.

### Architecture

| File                   | Responsibility                                                                      |
| ---------------------- | ----------------------------------------------------------------------------------- |
| `breadcrumb.tsx`       | Main breadcrumb component responsible for rendering the breadcrumb hierarchy.       |
| `breadcrumb-item.tsx`  | Renders individual breadcrumb items, including links and current-page presentation. |
| `breadcrumb.type.ts`   | Defines breadcrumb item and component prop types.                                   |
| `breadcrumb-labels.ts` | Centralizes custom breadcrumb labels for known routes.                              |
| `use-breadcrumbs.ts`   | Hook responsible for resolving the current route into breadcrumb items.             |

### Usage

The breadcrumb is integrated into `AppLayout`, independently of the Navbar.

```tsx
<AppNavbar />

<Breadcrumb />

<main>
  <Outlet />
</main>
```

### Custom Labels

Custom breadcrumb labels can be supplied through the `labels` prop to override automatically generated labels.

```tsx
<Breadcrumb
  labels={{
    '/profile': 'My Profile',
    '/settings': 'Settings',
  }}
/>
```

Known route labels are maintained in the breadcrumb label configuration.

## Component Exports

The root `index.ts` acts as the central export point for reusable components.

Export new shared components through this file to simplify imports across the application.

Example:

```ts
export { LoadingState } from './ui/loadingState';
export { Breadcrumb } from './layouts/breadcrumb/breadcrumb';
```

Usage:

```tsx
import { Breadcrumb, LoadingState } from '@/app/components';
```

## Guidelines

- Keep components reusable and independent of business logic.
- Use Material UI components where appropriate.
- Keep feature-specific components inside their respective feature directories.
- Export shared components through the root `index.ts`.
- Separate UI rendering from route-resolution logic.
- Add components when a repeated UI pattern needs to be shared.
