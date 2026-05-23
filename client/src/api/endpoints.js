export const ENDPOINTS = {
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
  },
  USERS: {
    PROFILE: '/users/profile',
    UPLOADS: '/users/uploads',
  },
  NOTES: {
    BASE: '/notes',
    BY_ID: (id) => `/notes/${id}`,
    UPVOTE: (id) => `/notes/${id}/upvote`,
    DOWNLOAD: (id) => `/notes/${id}/download`,
  },
  BOOKMARKS: {
    BASE: '/bookmarks',
    TOGGLE: (noteId) => `/bookmarks/${noteId}`,
  },
  COMMENTS: {
    BY_NOTE: (noteId) => `/comments/note/${noteId}`,
    DELETE: (id) => `/comments/${id}`,
  },
  ADMIN: {
    DASHBOARD: '/admin/dashboard',
    MODERATE: (id) => `/admin/notes/${id}/moderate`,
    BAN_USER: (id) => `/admin/users/${id}/ban`,
    REPORTS: '/admin/reports',
  },
  REPORTS: '/reports',
  HEALTH: '/health',
};
