import axios from 'axios';
import logger from '../../utils/logger';

const PROD_URL = import.meta.env.VITE_API_URL || 'https://rlcodexabackendlast.onrender.com/api';
export const API_BASE_URL = typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ? 'http://localhost:5000/api'
  : PROD_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use(
  config => {
    logger.debug('API_REQUEST', {
      method: config.method?.toUpperCase(),
      url: config.url,
      baseURL: config.baseURL,
      body: config.data ? (() => {
        try { return JSON.parse(config.data); } catch { return config.data; }
      })() : undefined,
    });
    return config;
  },
  error => {
    logger.error('API_REQUEST_ERROR', { message: error.message });
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  response => {
    logger.info('API_RESPONSE', {
      status: response.status,
      url: response.config.url,
      method: response.config.method?.toUpperCase(),
    });
    return response;
  },
  error => {
    const data = {
      status: error.response?.status,
      url: error.config?.url,
      method: error.config?.method?.toUpperCase(),
      message: error.response?.data?.message || error.message,
      responseData: error.response?.data,
    };
    logger.error('API_ERROR', data);
    return Promise.reject(error);
  }
);

export default api;
