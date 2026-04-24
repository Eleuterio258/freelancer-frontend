import api from './axios';
import type {
  ContestDto,
  ContestSheetDto,
  CreateContestInput,
  UpdateContestInput,
  CreateContestSheetInput,
} from '../types';

export const concursoApi = {
  list: (userId?: number) =>
    api.get<ContestDto[]>('api/contests', { params: userId ? { userId } : undefined }),

  getById: (id: number) =>
    api.get<ContestDto[]>('api/contests').then(res => {
      const found = res.data.find(c => c.id === id);
      if (!found) throw new Error('Concurso não encontrado');
      return { ...res, data: found };
    }),

  create: (data: CreateContestInput) =>
    api.post<ContestDto>('api/contests', data),

  update: (id: number, data: UpdateContestInput) =>
    api.put<ContestDto>(`api/contests/${id}`, data),

  delete: (id: number) =>
    api.delete<boolean>(`api/contests/${id}`),

  listSheets: (contestId?: number) =>
    api.get<ContestSheetDto[]>('api/contest-sheets', { params: contestId ? { contestId } : undefined }),

  createSheet: (data: CreateContestSheetInput) =>
    api.post<ContestSheetDto>('api/contest-sheets', data),
};
