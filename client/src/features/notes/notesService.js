import { api } from '@/api/axios';
import { ENDPOINTS } from '@/api/endpoints';

export const notesService = {
  list: (params) => api.get(ENDPOINTS.NOTES.BASE, { params }),
  getById: (id) => api.get(ENDPOINTS.NOTES.BY_ID(id)),
  create: (formData) =>
    api.post(ENDPOINTS.NOTES.BASE, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  upvote: (id) => api.post(ENDPOINTS.NOTES.UPVOTE(id)),
  download: (id) => api.post(ENDPOINTS.NOTES.DOWNLOAD(id)),
  delete: (id) => api.delete(ENDPOINTS.NOTES.BY_ID(id)),
};
