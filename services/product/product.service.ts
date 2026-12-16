import { apiClient } from '@/lib/api-client';
import type { Category } from '@/services/category/category.service';
import type {
  PaginatedResponse,
  PaginationParams,
} from '@/types/paginated-response.interface';

export interface Product {
  id: string;
  categoryId: string;
  category: Category;
  name: string;
  description: string | null;
  price: string;
  costPrice: string;
  stockQuantity: number;
  image: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductPayload {
  categoryId: string;
  name: string;
  description: string;
  price: number;
  costPrice: number;
  stockQuantity: number;
  isActive: boolean;
  imageFile: File | null;
}

function toProductFormData(payload: ProductPayload): FormData {
  const formData = new FormData();
  formData.append('categoryId', payload.categoryId);
  formData.append('name', payload.name);
  formData.append('description', payload.description);
  formData.append('price', String(payload.price));
  formData.append('costPrice', String(payload.costPrice));
  formData.append('stockQuantity', String(payload.stockQuantity));
  formData.append('isActive', String(payload.isActive));

  if (payload.imageFile) {
    formData.append('image', payload.imageFile);
  }

  return formData;
}

export const productService = {
  async create(payload: ProductPayload): Promise<Product> {
    const { data } = await apiClient.post<Product>(
      '/products',
      toProductFormData(payload),
    );

    return data;
  },

  async update(id: string, payload: ProductPayload): Promise<Product> {
    const { data } = await apiClient.patch<Product>(
      `/products/${id}`,
      toProductFormData(payload),
    );

    return data;
  },

  async remove(id: string): Promise<void> {
    await apiClient.delete(`/products/${id}`);
  },

  async findAll(params: PaginationParams): Promise<PaginatedResponse<Product>> {
    const { data } = await apiClient.get<PaginatedResponse<Product>>(
      '/products',
      { params },
    );

    return data;
  },
};
