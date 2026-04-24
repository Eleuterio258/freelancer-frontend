import api from './axios';
import type { AdDto, CreateAdInput, UpdateAdInput } from '../types';

export const adsApi = {
  list: (companyId?: number) =>
    api.get<AdDto[]>('api/ads', { params: companyId ? { companyId } : undefined }),

  create: (data: CreateAdInput) =>
    api.post<AdDto>('api/ads', data),

  update: (id: number, data: UpdateAdInput) =>
    api.put<AdDto>(`api/ads/${id}`, data),

  delete: (id: number) =>
    api.delete<boolean>(`api/ads/${id}`),

  associateCompany: (adId: number, companyId: number) =>
    api.post<boolean>(`api/ads/${adId}/companies/${companyId}`),
};
