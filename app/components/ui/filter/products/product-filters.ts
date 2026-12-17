import type { Category } from '@/services/category/category.service';
import { FilterGroup } from '../filterChips';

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
      label: 'Stock availability',
      selectionMode: 'multiple',
      options: [
        { label: 'In stock', value: 'in_stock' },
        { label: 'Low stock', value: 'low_stock' },
        { label: 'Out of stock', value: 'out_of_stock' },
      ],
    },
    {
      id: 'price',
      label: 'Price range',
      selectionMode: 'single',
      options: [
        { label: 'Under $25', value: 'under_25' },
        { label: '$25 – $50', value: '25_50' },
        { label: '$50 – $100', value: '50_100' },
        { label: '$100+', value: 'over_100' },
      ],
    },
  ];
}
