import api, { API_BASE_URL } from './axiosClient';
export { API_BASE_URL };

export const get = (path, params) =>
  api.get(path, { params }).then(r => r.data);

export const post = (path, body) =>
  api.post(path, body).then(r => r.data);

export const put = (path, body) =>
  api.put(path, body).then(r => r.data);

export const remove = (path) =>
  api.delete(path).then(r => r.data);
