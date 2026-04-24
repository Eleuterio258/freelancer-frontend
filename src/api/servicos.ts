import api from './axios';
import type { ServiceDto, CreateServiceInput, UpdateServiceInput } from '../types';

export const servicosApi = {
  list: (categoryId?: number, creatorId?: number) =>
    api.get<ServiceDto[]>('api/services', { params: { categoryId, creatorId } }),

  getById: (id: number) =>
    api.get<ServiceDto>(`api/services/${id}`),

  create: (data: CreateServiceInput) =>
    api.post<ServiceDto>('api/services', data),

  update: (id: number, data: UpdateServiceInput) =>
    api.put<ServiceDto>(`api/services/${id}`, data),

  delete: (id: number) =>
    api.delete<boolean>(`api/services/${id}`),

  uploadImage: (serviceId: number, file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post<ServiceDto>(`api/services/${serviceId}/images`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};
