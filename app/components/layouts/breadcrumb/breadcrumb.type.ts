export interface BreadcrumbItem {
  /**
   * Text displayed in the breadcrumb.
   */
  label: string;

  /**
   * Navigation destination.
   * Undefined for the current page.
   */
  path?: string;

  /**
   * Whether this item represents the current page.
   */
  isCurrent: boolean;
}

export interface BreadcrumbProps {
  /**
   * Optional custom labels for dynamic route segments.
   */
  labels?: Record<string, string>;
}
