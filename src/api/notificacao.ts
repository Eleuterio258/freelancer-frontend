const NOT_IMPLEMENTED = (): Promise<any> =>
  Promise.reject(new Error('Funcionalidade não implementada no backend'));

export const notificacaoApi = {
  getActivas: (_id: any) => NOT_IMPLEMENTED(),
  getTodosActivas: (_id: any) => NOT_IMPLEMENTED(),
  getTodas: (_id: any) => NOT_IMPLEMENTED(),
  getById: (_id: any) => NOT_IMPLEMENTED(),
};
