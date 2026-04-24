import api from './axios';
import type { SkillDto, CreateSkillInput, UpdateSkillInput } from '../types';

export const skillsApi = {
  list: () =>
    api.get<SkillDto[]>('api/skills'),

  listMine: () =>
    api.get<SkillDto[]>('api/skills/mine'),

  create: (skillName: string) =>
    api.post<SkillDto>('api/skills', { skillName } as CreateSkillInput),

  addMine: (skillId: number) =>
    api.post<SkillDto>(`api/skills/${skillId}/mine`),

  removeMine: (skillId: number) =>
    api.delete<boolean>(`api/skills/${skillId}/mine`),

  update: (id: number, skillName: string) =>
    api.put<SkillDto>(`api/skills/${id}`, { id, skillName } as UpdateSkillInput),

  delete: (id: number) =>
    api.delete<boolean>(`api/skills/${id}`),
};
