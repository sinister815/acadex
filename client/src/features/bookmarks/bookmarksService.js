import { api } from '@/api/axios';
import { ENDPOINTS } from '@/api/endpoints';

export const bookmarksService = {
  list: (params) => api.get(ENDPOINTS.BOOKMARKS.BASE, { params }),
  toggle: (noteId) => api.post(ENDPOINTS.BOOKMARKS.TOGGLE(noteId)),
};
