import { api } from '@/api/axios';
import { ENDPOINTS } from '@/api/endpoints';

export const authService = {
  register: (data) => api.post(ENDPOINTS.AUTH.REGISTER, data),
  login: (data) => api.post(ENDPOINTS.AUTH.LOGIN, data),
  logout: () => api.post(ENDPOINTS.AUTH.LOGOUT),
  getMe: () => api.get(ENDPOINTS.AUTH.ME),
};
