import { get, post } from './api';

export const fetchBackendStatus = () => get('/health');

export const register = (payload) => post('/auth/register', payload);
export const registerDirect = (payload) => post('/auth/register-direct', payload);
export const login = (payload) => post('/auth/login', payload);
export const logout = (payload) => post('/auth/logout', payload);
