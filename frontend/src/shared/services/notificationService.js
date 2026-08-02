import { get, post, put } from './api';

export const fetchNotifications = (userId, limit = 50) =>
  get('/notifications', { userId, limit });

export const markNotificationRead = (id) => put(`/notifications/read/${id}`);

export const markAllNotificationsRead = (userId) => put('/notifications/read-all', { userId });

export const createNotification = (data) => post('/notifications/create', data);

export const createManyNotifications = (data) => post('/notifications/create-many', data);
