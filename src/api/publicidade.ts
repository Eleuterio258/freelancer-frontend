// Legacy wrapper — redirects to adsApi
import { adsApi } from './ads';
import type { Publicidade } from '../types';

export const publicidadeApi = {
  fotosDoFooter: () =>
    adsApi.list().then(res => ({
      ...res,
      data: (res.data as any[]).map(ad => ({
        id: ad.id,
        foto1: ad.imageUrls?.[0] || '',
        foto2: ad.imageUrls?.[1] || '',
        link: ad.adLocation || '',
        titulo: ad.adLocation || '',
      } as Publicidade)),
    })),

  criar: (_formData: FormData) =>
    Promise.reject(new Error('Use adsApi.create com CreateAdInput')),

  listar: () =>
    adsApi.list().then(res => ({
      ...res,
      data: (res.data as any[]).map(ad => ({
        id: ad.id,
        foto1: ad.imageUrls?.[0] || '',
        foto2: ad.imageUrls?.[1] || '',
        link: ad.adLocation || '',
        titulo: ad.adLocation || '',
      } as Publicidade)),
    })),

  getById: (_id: any) =>
    Promise.reject(new Error('Use adsApi.list ou adsApi.update')),
};
