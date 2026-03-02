import api from '@/lib/api';
import type { ProductStatus, ProductType, CourseLevel } from './product.constants';

export type { ProductStatus, ProductType };

export interface AdminCategorySummary {
  id: string;
  name: string;
  slug: string;
}

export interface PublicCategorySummary {
  name: string;
  slug: string;
}

export interface CourseDetails {
  level: CourseLevel | null;
  languageCode: string | null;
  totalLessons?: number | null;
  totalDurationMinutes?: number | null;
  requirements?: string | null;
  whatYouWillLearn?: string | null;
  targetAudience?: string | null;
  previewVideoAssetId?: string | null;
}

export interface PublicProduct {
  name: string;
  slug: string;
  description: string;
  price: number;
  currency: string;
  imageUrl: string;
  type: ProductType;
  categories?: PublicCategorySummary[];
  courseDetails?: CourseDetails | null;
}

export interface AdminProduct {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  currency: string;
  imageUrl: string;
  type: ProductType;
  status: ProductStatus;
  stock: number | null;
  createdAt: string;
  updatedAt: string;
  categories?: AdminCategorySummary[];
  courseDetails?: CourseDetails | null;
}

type ProductQueryParams = {
  type?: ProductType;
  category?: string;
  q?: string;
};

export const productPublicService = {
  async getProducts(type?: ProductType, category?: string): Promise<PublicProduct[]> {
    const params: ProductQueryParams = {};
    if (type) {
      params.type = type;
    }
    if (category) {
      params.category = category;
    }
    
    const response = await api.get<PublicProduct[]>('/api/products', { params });
    return response.data;
  },

  async getProductBySlug(slug: string): Promise<PublicProduct | null> {
    try {
      const cleanSlug = slug.replace(/^\/+|\/+$/g, "");
      const response = await api.get<PublicProduct>(`/api/products/${encodeURIComponent(cleanSlug)}`);
      return response.data;
    } catch (error: unknown) {
      // Return null if not found (404) or other error handling
      console.error('Error fetching product by slug:', error);
      return null;
    }
  },

  async searchProducts(query: string, category?: string): Promise<PublicProduct[]> {
    const params: ProductQueryParams = { q: query };
    if (category) {
      params.category = category;
    }
    
    const response = await api.get<PublicProduct[]>('/api/products/search', { params });
    return response.data;
  },
};

export const productAdminService = {
  async getProducts(type?: ProductType, category?: string): Promise<AdminProduct[]> {
    const params: ProductQueryParams = {};
    if (type) params.type = type;
    if (category) params.category = category;
    const response = await api.get<AdminProduct[]>('/api/admin/products', { params });
    return response.data;
  },

  async getProductById(id: string): Promise<AdminProduct | null> {
    try {
      const response = await api.get<AdminProduct>(`/api/admin/products/${encodeURIComponent(id)}`);
      return response.data;
    } catch (error: unknown) {
      console.error('Error fetching admin product by id:', error);
      return null;
    }
  },

  async createProduct(data: {
    name: string;
    description?: string;
    price: number;
    currency: string;
    stock?: number | null;
    imageUrl?: string;
    type: ProductType;
    status: ProductStatus;
    categoryIds?: string[];
    courseDetails?: {
      level: CourseLevel;
      languageCode: string;
      totalLessons?: number | null;
      totalDurationMinutes?: number | null;
      requirements?: string | null;
      whatYouWillLearn?: string | null;
      targetAudience?: string | null;
      previewVideoAssetId?: string | null;
    };
  }): Promise<AdminProduct> {
    const response = await api.post<AdminProduct>('/api/admin/products', data);
    return response.data;
  },

  async updateProduct(id: string, data: {
    name?: string;
    slug?: string;
    description?: string;
    price?: number;
    currency?: string;
    stock?: number | null;
    imageUrl?: string;
    type?: ProductType;
    status?: ProductStatus;
    categoryIds?: string[];
    courseDetails?: {
      level?: CourseLevel;
      languageCode?: string;
      totalLessons?: number | null;
      totalDurationMinutes?: number | null;
      requirements?: string | null;
      whatYouWillLearn?: string | null;
      targetAudience?: string | null;
      previewVideoAssetId?: string | null;
    };
  }): Promise<AdminProduct> {
    const response = await api.put<AdminProduct>(`/api/admin/products/${id}`, data);
    return response.data;
  }
};
