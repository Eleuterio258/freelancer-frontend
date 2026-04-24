import api from './axios';
import type {
  PostDto,
  PostCommentDto,
  CreatePostInput,
  UpdatePostInput,
  AddPostCommentInput,
  UpdatePostCommentInput,
} from '../types';

export const forumApi = {
  listar: () =>
    api.get<PostDto[]>('api/posts'),

  criar: (data: CreatePostInput) =>
    api.post<PostDto>('api/posts', data),

  getById: (id: number) => {
    // Backend does not have GET /api/posts/{id}; fallback to list and filter
    return api.get<PostDto[]>('api/posts').then(res => {
      const found = res.data.find(p => p.id === id);
      if (!found) throw new Error('Post não encontrado');
      return { ...res, data: found };
    });
  },

  updatePost: (id: number, data: UpdatePostInput) =>
    api.put<PostDto>(`api/posts/${id}`, data),

  deletePost: (id: number) =>
    api.delete<boolean>(`api/posts/${id}`),

  listComments: (postId: number) =>
    api.get<PostCommentDto[]>('api/posts/comments', { params: { postId } }),

  addComment: (data: AddPostCommentInput) =>
    api.post<PostCommentDto>('api/posts/comments', data),

  updateComment: (id: number, content: string) =>
    api.put<PostCommentDto>(`api/posts/comments/${id}`, { id, content } as UpdatePostCommentInput),

  deleteComment: (id: number) =>
    api.delete<boolean>(`api/posts/comments/${id}`),
};
