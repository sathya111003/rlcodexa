import { get, post, put } from './api';

export const sendMessage = (data) => post('/messages/send', data);
export const fetchThreads = (userId) => get('/messages/threads', { userId });
export const fetchThread = (user1, user2) => get('/messages/thread', { user1, user2 });
export const markRead = (messageId) => put(`/messages/read/${messageId}`);
export const markThreadRead = (userId, peerId) => put('/messages/read-thread', { userId, peerId });
export const fetchUnreadCount = (userId) => get('/messages/unread-count', { userId });
export const fetchTrainerStudents = (trainerId) => get('/messages/trainer-students', { trainerId });
export const fetchStudentTrainer = (studentId) => get('/messages/student-trainer', { studentId });
export const sendAlert = (data) => post('/messages/alert', data);
