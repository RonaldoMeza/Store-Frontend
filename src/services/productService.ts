import api from '@/lib/api';
import type { ProductStatus, ProductType, CourseLevel } from './product.constants';

export type { ProductStatus, ProductType };

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  parentId?: string | null;
}

export interface Product {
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
  categories?: Category[];
  courseDetails?: {
    level: CourseLevel | null;
    languageCode: string | null;
    totalLessons?: number | null;
    totalDurationMinutes?: number | null;
    requirements?: string | null;
    whatYouWillLearn?: string | null;
    targetAudience?: string | null;
    previewVideoAssetId?: string | null;
  } | null;
}

type ProductQueryParams = {
  type?: ProductType;
  category?: string;
  q?: string;
};

export const productService = {
  async getProducts(type?: ProductType, category?: string): Promise<Product[]> {
    const params: ProductQueryParams = {};
    if (type) {
      params.type = type;
    }
    if (category) {
      params.category = category;
    }
    
    const response = await api.get<Product[]>('/api/products', { params });
    return response.data;
  },

  async getProductBySlug(slug: string): Promise<Product | null> {
    try {
      const cleanSlug = slug.replace(/^\/+|\/+$/g, "");
      const response = await api.get<Product>(`/api/products/${encodeURIComponent(cleanSlug)}`);
      return response.data;
    } catch (error: unknown) {
      // Return null if not found (404) or other error handling
      console.error('Error fetching product by slug:', error);
      return null;
    }
  },

  async getAdminProductBySlug(slug: string): Promise<Product | null> {
    try {
      const cleanSlug = slug.replace(/^\/+|\/+$/g, "");
      const response = await api.get<Product>(`/api/products/admin/${encodeURIComponent(cleanSlug)}`);
      return response.data;
    } catch (error: unknown) {
      console.error('Error fetching admin product by slug:', error);
      return null;
    }
  },

  async searchProducts(query: string, category?: string): Promise<Product[]> {
    const params: ProductQueryParams = { q: query };
    if (category) {
      params.category = category;
    }
    
    const response = await api.get<Product[]>('/api/products/search', { params });
    return response.data;
  },

  async getCategories(): Promise<Category[]> {
    const response = await api.get<Category[]>('/api/categories');
    return response.data;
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
  }): Promise<Product> {
    const response = await api.post<Product>('/api/products', data);
    return response.data;
  },

  async updateProduct(id: string, data: {
    name?: string;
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
  }): Promise<Product> {
    const response = await api.put<Product>(`/api/products/${id}`, data);
    return response.data;
  }
};
