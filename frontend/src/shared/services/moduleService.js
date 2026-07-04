import { get, post } from './api';

export const fetchModules = () => get('/admin/modules');
export const createModule = (data) => post('/trainer/modules', data);
export const createSubModule = (moduleKey, data) =>
  post(`/trainer/modules/${moduleKey}/submodules`, data);
