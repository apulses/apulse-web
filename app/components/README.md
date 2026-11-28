# Components

This directory contains reusable UI and layout components used throughout the Apulse frontend.

## Structure

```text
components/
├── ui/
│   ├── app-alert/
│   │   ├── app-alert.tsx
│   │   └── app-alert.type.ts
│   ├── loadingState.tsx
│   ├── avatarProfile.tsx
│   └── role-chip.tsx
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
| `AppAlert`       | Displays app-wide alerts in a responsive MUI Snackbar.                                                     |
| `AvatarProfile`  | Displays a user's profile image from MinIO with an initials fallback.                                      |
| `RoleChip`       | Displays a user's role with a corresponding icon and label.                                                |
| `Navbar`         | Displays application branding, theme switching, profile actions, settings, and authentication actions.     |
| `Sidebar`        | Provides application navigation, collapsible behavior, responsive drawer support, and workspace selection. |
| `Breadcrumb`     | Displays the current navigation hierarchy and allows navigation to parent routes.                          |
| `AppLayout`      | Combines the Sidebar, Navbar, Breadcrumb, and page content into the application layout.                    |
| `BreadcrumbItem` | Renders an individual breadcrumb item with navigation and current-page styling.                            |

                          |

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

### AvatarProfile

A reusable avatar component that retrieves profile images from MinIO and displays user initials as a fallback when no image is available.

**Usage:**

```tsx
import { AvatarProfile } from '@/app/components';

<AvatarProfile name={user.name} imageKey={user.avatar} size={48} />;
```

### RoleChip

A reusable MUI Chip component that displays a user's role with its corresponding icon and human-readable label.

**Usage:**

```tsx
import { RoleChip } from '@/app/components';

<RoleChip roleCode={user.roleCode} sx={{ mt: 1 }} />;
```

### AppAlert

`AppAlert` renders alerts from the global `AlertProvider` in a responsive Snackbar. The provider and alert renderer are mounted by the application provider tree. Use `useAlert` from a client component to display an alert:

```tsx
import { useAlert } from '@/app/hooks/useAlert';

function SaveButton() {
  const { showAlert } = useAlert();

  return (
    <button
      type="button"
      onClick={() =>
        showAlert({ message: 'Changes saved.', severity: 'success' })
      }
    >
      Save
    </button>
  );
}
```

`AlertOptions` supports a `message`, an optional `severity` (`success`, `error`, `warning`, or `info`), and an optional `duration` in milliseconds.
