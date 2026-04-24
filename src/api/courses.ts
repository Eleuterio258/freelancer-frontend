const NOT_IMPLEMENTED = (): Promise<any> =>
  Promise.reject(new Error('Funcionalidade não implementada no backend'));

export const coursesApi = {
  getCourses: () => NOT_IMPLEMENTED(),
  getAll: () => NOT_IMPLEMENTED(),
  getLectures: () => NOT_IMPLEMENTED(),
  getById: (_id: any) => NOT_IMPLEMENTED(),
  getImages: (_id: any) => NOT_IMPLEMENTED(),
  incrementView: (_id: any) => NOT_IMPLEMENTED(),
  upload: (_formData: FormData) => NOT_IMPLEMENTED(),
  participarCurso: (_formData: FormData) => NOT_IMPLEMENTED(),
  participarPalestra: (_formData: FormData) => NOT_IMPLEMENTED(),
};
