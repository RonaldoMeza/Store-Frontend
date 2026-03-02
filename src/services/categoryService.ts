import api from '@/lib/api';

export interface PublicCategory {
  name: string;
  slug: string;
  description?: string;
}

export interface AdminCategory {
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

export const categoryPublicService = {
  async getCategories(): Promise<PublicCategory[]> {
    const response = await api.get<PublicCategory[]>('/api/categories');
    return response.data;
  },
  async getCategoryById(id: string): Promise<PublicCategory> {
    const response = await api.get<PublicCategory>(`/api/categories/${id}`);
    return response.data;
  },
};

export const categoryAdminService = {
  async getCategories(): Promise<AdminCategory[]> {
    const response = await api.get<AdminCategory[]>('/api/admin/categories');
    return response.data;
  },
  async createCategory(data: CreateCategoryRequest): Promise<AdminCategory> {
    const response = await api.post<AdminCategory>('/api/admin/categories', data);
    return response.data;
  },
  async getCategoryById(id: string): Promise<AdminCategory> {
    const response = await api.get<AdminCategory>(`/api/admin/categories/${id}`);
    return response.data;
  },
  async updateCategory(id: string, data: { name?: string; description?: string; parentId?: string | null }): Promise<AdminCategory> {
    const response = await api.put<AdminCategory>(`/api/admin/categories/${id}`, data);
    return response.data;
  },
  async deleteCategory(id: string): Promise<void> {
    await api.delete(`/api/admin/categories/${id}`);
  }
};
