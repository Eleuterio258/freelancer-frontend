const NOT_IMPLEMENTED = (): Promise<any> =>
  Promise.reject(new Error('Funcionalidade não implementada no backend'));

export const newsletterApi = {
  subscrever: (_email: string) => NOT_IMPLEMENTED(),
  descadastrar: (_email: string) => NOT_IMPLEMENTED(),
};
