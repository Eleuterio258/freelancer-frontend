import api from './axios';
import type { CategoryDto, SubCategoryDto } from '../types';

export const categoriesApi = {
  getCategories: () =>
    api.get<CategoryDto[]>('api/categories'),

  createCategory: (name: string, description?: string, imageUrls?: string[]) =>
    api.post<CategoryDto>('api/categories', { name, description, imageUrls }),

  updateCategory: (id: number, name: string, description?: string, imageUrls?: string[]) =>
    api.put<CategoryDto>(`api/categories/${id}`, { name, description, imageUrls }),

  deleteCategory: (id: number) =>
    api.delete<boolean>(`api/categories/${id}`),

  getSubcategories: (categoryId?: number) =>
    api.get<SubCategoryDto[]>('api/subcategories', { params: categoryId ? { categoryId } : undefined }),

  createSubcategory: (name: string, description?: string, categoryId?: number, imageUrls?: string[]) =>
    api.post<SubCategoryDto>('api/subcategories', { name, description, categoryId, imageUrls }),

  updateSubcategory: (id: number, name: string, description?: string, categoryId?: number, imageUrls?: string[]) =>
    api.put<SubCategoryDto>(`api/subcategories/${id}`, { name, description, categoryId, imageUrls }),

  deleteSubcategory: (id: number) =>
    api.delete<boolean>(`api/subcategories/${id}`),
};
