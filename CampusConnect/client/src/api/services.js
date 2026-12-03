import api from './axios';

export const authApi = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  refresh: () => api.post('/auth/refresh'),
  logout: () => api.post('/auth/logout'),
  getMe: () => api.get('/auth/me'),
  changePassword: (data) => api.patch('/auth/change-password', data),
  forgotPassword: (data) => api.post('/auth/forgot-password', data),
  resetPassword: (data) => api.post('/auth/reset-password', data),
};

export const userApi = {
  list: (params) => api.get('/users', { params }),
  getById: (id) => api.get(`/users/${id}`),
  updateMe: (data) => api.patch('/users/me', data),
};

export const connectionApi = {
  list: (params) => api.get('/connections', { params }),
  listRequests: (params) => api.get('/connections/requests', { params }),
  sendRequest: (recipientId) => api.post(`/connections/request/${recipientId}`),
  respond: (id, action) => api.patch(`/connections/${id}/respond`, { action }),
  remove: (id) => api.delete(`/connections/${id}`),
};

export const projectApi = {
  list: (params) => api.get('/projects', { params }),
  getById: (id) => api.get(`/projects/${id}`),
  create: (data) => api.post('/projects', data),
  update: (id, data) => api.patch(`/projects/${id}`, data),
  remove: (id) => api.delete(`/projects/${id}`),
  requestToJoin: (id, message) => api.post(`/projects/${id}/join-requests`, { message }),
  listJoinRequests: (id, params) => api.get(`/projects/${id}/join-requests`, { params }),
  respondJoinRequest: (requestId, action) =>
    api.patch(`/projects/join-requests/${requestId}/respond`, { action }),
};

export const teamApi = {
  list: (params) => api.get('/teams', { params }),
  getById: (id) => api.get(`/teams/${id}`),
  create: (data) => api.post('/teams', data),
  addMember: (id, data) => api.post(`/teams/${id}/members`, data),
  removeMember: (id, userId) => api.delete(`/teams/${id}/members/${userId}`),
};

export const postApi = {
  list: (params) => api.get('/posts', { params }),
  getById: (id) => api.get(`/posts/${id}`),
  create: (data) => api.post('/posts', data),
  remove: (id) => api.delete(`/posts/${id}`),
  toggleLike: (id) => api.post(`/posts/${id}/like`),
  listComments: (id, params) => api.get(`/posts/${id}/comments`, { params }),
  addComment: (id, content) => api.post(`/posts/${id}/comments`, { content }),
};

export const eventApi = {
  list: (params) => api.get('/events', { params }),
  getById: (id) => api.get(`/events/${id}`),
  create: (data) => api.post('/events', data),
  register: (id) => api.post(`/events/${id}/register`),
  unregister: (id) => api.delete(`/events/${id}/register`),
};

export const messageApi = {
  send: (data) => api.post('/messages', data),
  getConversation: (userId, params) => api.get(`/messages/${userId}`, { params }),
};

export const notificationApi = {
  list: (params) => api.get('/notifications', { params }),
  markAsRead: (id) => api.patch(`/notifications/${id}/read`),
  markAllAsRead: () => api.patch('/notifications/read-all'),
};

export const reportApi = {
  create: (data) => api.post('/reports', data),
  list: (params) => api.get('/reports', { params }),
  resolve: (id, data) => api.patch(`/reports/${id}/resolve`, data),
};

export const adminApi = {
  createCollege: (data) => api.post('/admin/colleges', data),
  listColleges: (params) => api.get('/admin/colleges', { params }),
  createCollegeAdmin: (data) => api.post('/admin/college-admins', data),
  getPlatformAnalytics: () => api.get('/admin/analytics'),
  getCollegeAnalytics: (params) => api.get('/admin/college-analytics', { params }),
  suspendUser: (id, isSuspended) => api.patch(`/admin/users/${id}/suspend`, { isSuspended }),
};
