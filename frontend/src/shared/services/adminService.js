import { get, post, remove } from './api';

export const fetchColleges = () => get('/admin/colleges');
export const createCollege = (data) => post('/admin/colleges', data);

export const fetchStaff = () => get('/admin/staff');
export const createStaff = (data) => post('/admin/staff', data);
export const deleteStaff = (userId) => remove(`/admin/staff/${userId}`);

export const fetchStudents = () => get('/admin/students');
export const approveStudent = (id) => post(`/admin/students/${id}/approve`);
export const deleteStudent = (id) => remove(`/admin/students/${id}`);
export const createWhitelistSlot = (data) => post('/admin/students/whitelist', data);

export const fetchSyslogs = () => get('/admin/syslogs');

export const fetchDepartments = () => get('/admin/departments');
export const fetchBatches = () => get('/admin/batches');
export const fetchSections = () => get('/admin/sections');
export const fetchSemesters = () => get('/admin/semesters');

export const resetAll = () => post('/admin/reset');
