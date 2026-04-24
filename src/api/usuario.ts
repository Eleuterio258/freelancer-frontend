// Legacy wrapper — redirects to profilesApi and skillsApi
// Use profilesApi and skillsApi directly for new code
import { profilesApi } from './profiles';
import { skillsApi } from './skills';

const NOT_IMPLEMENTED = (): Promise<any> =>
  Promise.reject(new Error('Endpoint legado removido. Use profilesApi ou skillsApi.'));

export const usuarioApi = {
  criar: () => NOT_IMPLEMENTED(),
  getById: () => NOT_IMPLEMENTED(),
  getByEmail: () => NOT_IMPLEMENTED(),
  updateFoto: () => NOT_IMPLEMENTED(),
  updatePerfil: () => NOT_IMPLEMENTED(),
  updatePerfilEmpresa: () => NOT_IMPLEMENTED(),
  addSkills: () => NOT_IMPLEMENTED(),
  removerSkill: () => NOT_IMPLEMENTED(),
  requererToken: () => NOT_IMPLEMENTED(),
  alterarSenha: () => NOT_IMPLEMENTED(),
};

// Re-export for convenience
export { profilesApi, skillsApi };
