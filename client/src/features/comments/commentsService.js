import { api } from '@/api/axios';
import { ENDPOINTS } from '@/api/endpoints';

export const commentsService = {
  list: (noteId, params) => api.get(ENDPOINTS.COMMENTS.BY_NOTE(noteId), { params }),
  create: (noteId, data) => api.post(ENDPOINTS.COMMENTS.BY_NOTE(noteId), data),
  delete: (id) => api.delete(ENDPOINTS.COMMENTS.DELETE(id)),
};
