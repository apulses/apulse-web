# Hooks

This directory contains reusable React hooks and shared UI utilities used throughout the Apulse frontend.

The goal is to centralize reusable logic, avoid duplication, and keep components focused on presentation.

## Directory Structure

```text
hooks/
├── README.md
├── theme-switcher.tsx
├── use-breadcrumbs.ts
├── use-date.ts
├── useLogout.ts
└── useMinioImage.ts
```

## Available Hooks and Utilities

| Hook / Component | Description                                                                                                 |
| ---------------- | ----------------------------------------------------------------------------------------------------------- |
| `useBreadcrumbs` | Generates breadcrumb items based on the current application route.                                          |
| `useDate`        | Provides reusable date formatting, relative time formatting, and date validation.                           |
| `useLogout`      | Handles the logout process, authentication cleanup, query cache clearing, and navigation to the login page. |
| `useMinioImage`  | Retrieves an image URL from the backend MinIO storage service using TanStack Query.                         |
| `useImageUrl`    | Provides a simplified interface for accessing MinIO image URLs, loading state, and errors.                  |
| `ThemeSwitcher`  | Reusable theme-switching UI component that toggles between Light and Dark modes.                            |

## Usage

### 1. useBreadcrumbs

Generates breadcrumb items dynamically using the current route and configured breadcrumb labels.

```tsx
import { useBreadcrumbs } from '@/app/hooks/use-breadcrumbs';

const items = useBreadcrumbs();
```

Custom labels can be provided when needed:

```tsx
const items = useBreadcrumbs({
  labels: {
    '/profile': 'My Profile',
  },
});
```

**Requirements:**

- Uses React Router's `useLocation`.
- Uses `BREADCRUMB_LABELS` as the default label configuration.
- Supports nested routes and dynamic route segments.

### 2. useDate

Provides centralized date formatting utilities using Day.js.

```tsx
import { useDate } from '@/app/hooks/use-date';

const {
  formatDate,
  formatDateTime,
  formatTime,
  formatRelativeDate,
  isValidDate,
} = useDate();
```

Example:

```tsx
formatDate(user.createdAt);
formatDateTime(user.updatedAt);
formatTime(user.createdAt);
formatRelativeDate(user.createdAt);
isValidDate(user.createdAt);
```

| Method               | Description                                     |
| -------------------- | ----------------------------------------------- |
| `formatDate`         | Formats a date using the localized date format. |
| `formatDateTime`     | Formats a date and time.                        |
| `formatTime`         | Formats the time only.                          |
| `formatRelativeDate` | Returns relative time, such as `2 hours ago`.   |
| `isValidDate`        | Checks whether a date value is valid.           |

Missing or invalid date values return `—` for formatting methods.

**Dependency:** `dayjs`

### 3. useLogout

Handles the authenticated user's logout workflow.

```tsx
import { useLogout } from '@/app/hooks/useLogout';

const { mutate: logout, isPending } = useLogout();

logout();
```

The hook:

- Calls the backend logout endpoint when a token is available.
- Signs out the current user.
- Clears the TanStack Query cache.
- Redirects the user to the login page.

**Dependencies:** TanStack Query, React Router, AuthContext, and the authentication service.

### 4. useMinioImage

Retrieves a temporary image URL from the backend storage service.

```tsx
import { useMinioImage } from '@/app/hooks/useMinioImage';

const { data, isLoading, error } = useMinioImage(user.avatar);
```

The query is automatically disabled when the provided storage key is empty or unavailable.

**Features:**

- Uses TanStack Query for caching.
- Uses the storage key as part of the query key.
- Configures a 50-minute stale time.
- Handles loading and error states.

### 5. useImageUrl

Provides a simplified interface for retrieving image URLs.

```tsx
import { useImageUrl } from '@/app/hooks/useMinioImage';

const { url, isLoading, error } = useImageUrl(user.avatar);
```

Use this hook when a component needs the resolved URL rather than the complete TanStack Query response.

### 6. ThemeSwitcher

A reusable UI component for switching between Light and Dark themes.

```tsx
import { ThemeSwitcher } from '@/app/hooks/theme-switcher';

<ThemeSwitcher />;
```

The component:

- Uses the existing `useAppTheme` context.
- Displays the appropriate theme icon.
- Provides a tooltip describing the available theme action.
- Follows the shared Apulse component styling.

## Development Guidelines

When adding new hooks or reusable utilities:

1. Keep each hook focused on a single responsibility.
2. Use TypeScript interfaces for parameters and return values when appropriate.
3. Reuse existing application contexts, services, and shared utilities.
4. Use TanStack Query for server-state management where applicable.
5. Handle missing values, loading states, and errors gracefully.
6. Avoid placing feature-specific business logic in globally shared hooks.
7. Keep reusable UI components separate from hooks when their responsibilities differ.
8. Use consistent naming conventions:
   - Hooks: `use-<name>.ts` or the existing project naming convention.
   - UI components: `<component-name>.tsx`.

## Important Notes

- Hooks that use React Router must be rendered inside the application's router context.
- Hooks using TanStack Query must be rendered inside the QueryClient provider.
- Theme-related components must use the existing application theme provider.
- MinIO image retrieval must go through the existing backend storage service.
- Date formatting should be centralized through `useDate` rather than duplicated across feature components.
