import { apiClient } from '@/lib/api-client';
import type {
  PaginatedResponse,
  PaginationParams,
} from '@/types/paginated-response.interface';

export interface CreateCategoryPayload {
  name: string;
  desc: string;
  image?: string;
}

export type UpdateCategoryPayload = CreateCategoryPayload;

export interface Category {
  id: string;
  name: string;
  desc: string;
  image: string | null;
  created_at: string;
  updated_at: string;
}

export const categoryService = {
  async create(payload: CreateCategoryPayload): Promise<Category> {
    const { data } = await apiClient.post<Category>('/category', payload);

    return data;
  },

  async update(id: string, payload: UpdateCategoryPayload): Promise<Category> {
    const { data } = await apiClient.patch<Category>(
      `/category/${id}`,
      payload,
    );

    return data;
  },

  async remove(id: string): Promise<void> {
    await apiClient.delete(`/category/${id}`);
  },

  async findAll(
    params: PaginationParams,
  ): Promise<PaginatedResponse<Category>> {
    const { data } = await apiClient.get<PaginatedResponse<Category>>(
      '/category',
      { params },
    );

    return data;
  },

  async findById(id: string): Promise<Category> {
    const { data } = await apiClient.get<Category>(`/category/${id}`);

    return data;
  },
};
