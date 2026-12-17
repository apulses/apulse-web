## FilterChips Component

A reusable component for adding interactive filters to listing pages. Supports single and multiple selections, individual filter removal, and clearing all selected filters.

### 1. Import

```tsx
import { useMemo, useState } from 'react';

import {
  FilterChips,
  type FilterValues,
} from '@/components/common/filter-chips';

import { getProductFilterGroups } from './product-filters';
```

### 2. Initialize Filter State

Use React state to manage selected filters.

```tsx
const [filters, setFilters] = useState<FilterValues>({});
```

### 3. Define Filter Groups

Create a `product-filters.ts` file to configure product-specific filters.

```tsx
import type { FilterGroup } from '@/components/common/filter-chips';
import type { Category } from '@/services/category/category.service';

export function getProductFilterGroups(categories: Category[]): FilterGroup[] {
  return [
    {
      id: 'category',
      label: 'Category',
      selectionMode: 'multiple',
      options: categories.map((category) => ({
        label: category.name,
        value: category.id,
      })),
    },
    {
      id: 'status',
      label: 'Status',
      selectionMode: 'single',
      options: [
        { label: 'Active', value: 'true' },
        { label: 'Inactive', value: 'false' },
      ],
    },
    {
      id: 'stock',
      label: 'Stock Availability',
      selectionMode: 'multiple',
      options: [
        { label: 'In Stock', value: 'in_stock' },
        { label: 'Low Stock', value: 'low_stock' },
        { label: 'Out of Stock', value: 'out_of_stock' },
      ],
    },
    {
      id: 'price',
      label: 'Price Range',
      selectionMode: 'single',
      options: [
        { label: 'Under $25', value: 'under_25' },
        { label: '$25 - $50', value: '25_50' },
        { label: '$50 - $100', value: '50_100' },
        { label: '$100+', value: 'over_100' },
      ],
    },
  ];
}
```

### 4. Use FilterChips

Example inside the Products page:

```tsx
export default function ProductsPage() {
  const [filters, setFilters] = useState<FilterValues>({});

  const { data: categoriesData } = useCategories({
    page: 1,
    limit: 100,
  });

  const categories = categoriesData?.data ?? [];

  const filterGroups = useMemo(
    () => getProductFilterGroups(categories),
    [categories],
  );

  return (
    <>
      <FilterChips
        groups={filterGroups}
        value={filters}
        onChange={setFilters}
      />

      {/* Products listing */}
    </>
  );
}
```

### 5. Integrate with the Products API

Convert the selected filters into API query parameters:

```tsx
const productParams = {
  page,
  limit,
  categoryIds: filters.category?.length ? filters.category : undefined,
  isActive: filters.status?.[0],
  stockStatuses: filters.stock?.length ? filters.stock : undefined,
  priceRange: filters.price?.[0],
};

const { data, isLoading } = useProducts(productParams);
```

The backend must support these parameters for server-side filtering.

### FilterChips Props

| Prop       | Type                              | Description                              |
| ---------- | --------------------------------- | ---------------------------------------- |
| `groups`   | `FilterGroup[]`                   | Defines filter groups and their options. |
| `value`    | `FilterValues`                    | Currently selected filters.              |
| `onChange` | `(filters: FilterValues) => void` | Called whenever the selection changes.   |

### Filter Group Properties

| Property        | Type                     | Description                     |
| --------------- | ------------------------ | ------------------------------- |
| `id`            | `string`                 | Unique filter group identifier. |
| `label`         | `string`                 | Display label.                  |
| `options`       | `FilterOption[]`         | Available filter options.       |
| `selectionMode` | `'single' \| 'multiple'` | Controls selection behavior.    |

### Features

- Interactive filter chips.
- Single and multiple selection modes.
- Individual filter removal by clicking selected chips.
- Clear All option.
- Dynamic filter options.
- Controlled state management.
- Reusable across products, categories, users, orders, and other listing pages.

**Important:** Different filter groups should be combined using `AND`, while multiple selections within the same group should be combined using `OR`. Reset pagination whenever filters change.
