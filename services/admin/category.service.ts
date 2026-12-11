import { apiClient } from '@/lib/api-client';

export interface CreateCategoryPayload {
  name: string;
  desc: string;
  image?: string;
}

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
};
