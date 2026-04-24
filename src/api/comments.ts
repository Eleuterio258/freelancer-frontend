const NOT_IMPLEMENTED = (): Promise<any> =>
  Promise.reject(new Error('Comentários em serviços não são suportados pelo backend'));

export const commentsApi = {
  comentar: (_description: string, _commentedItemId: string, _userId: string) => NOT_IMPLEMENTED(),
  comentarForum: (_description: string, _commentedItemId: string, _userId: string) => NOT_IMPLEMENTED(),
  getByServico: (_id: any) => NOT_IMPLEMENTED(),
};
