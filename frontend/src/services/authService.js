import { get, post } from './api';

export const fetchBackendStatus = () => get('/health');
export const fetchStudents = () => get('/admin/students');
export const fetchSyslogs = () => get('/admin/syslogs');
export const fetchColleges = () => get('/admin/colleges');
export const fetchDepartments = () => get('/admin/departments');
export const fetchBatches = () => get('/admin/batches');
export const fetchSections = () => get('/admin/sections');
export const fetchSemesters = () => get('/admin/semesters');
export const fetchModules = () => get('/admin/modules');

export const register = (payload) => post('/auth/register', payload);
export const registerDirect = (payload) => post('/auth/register-direct', payload);
export const login = (payload) => post('/auth/login', payload);
export const logout = (payload) => post('/auth/logout', payload);
export const saveCompletedModule = (payload) => post('/student/completed-modules', payload);
