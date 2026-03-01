import api from '@/lib/api';

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  parentId?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCategoryRequest {
  name: string;
  description?: string;
  parentId?: string | null;
}

export const categoryService = {
  async getCategories(): Promise<Category[]> {
    const response = await api.get<Category[]>('/api/categories');
    return response.data;
  },

  async createCategory(data: CreateCategoryRequest): Promise<Category> {
    const response = await api.post<Category>('/api/categories', data);
    return response.data;
  },

  async getCategoryById(id: string): Promise<Category> {
    const response = await api.get<Category>(`/api/categories/${id}`);
    return response.data;
  },

  async deleteCategory(id: string): Promise<void> {
    await api.delete(`/api/categories/${id}`);
  }
  ,
  async updateCategory(id: string, data: { name?: string; description?: string; parentId?: string | null }): Promise<Category> {
    const response = await api.put<Category>(`/api/categories/${id}`, data);
    return response.data;
  }
};
