// src/utils/api.ts
import axios from 'axios';
import { sanitizeInput } from '../security/sanitizeHtml';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
});

// Интерцептор для санитизации запросов
api.interceptors.request.use(
  (config) => {
    if (config.data && typeof config.data === 'object') {
      // Санитизация данных запроса
      config.data = sanitizeRequestData(config.data);
    }
    
    if (config.params) {
      config.params = sanitizeRequestData(config.params);
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

const sanitizeRequestData = (data: any): any => {
  if (typeof data === 'string') {
    return sanitizeInput(data);
  }
  
  if (Array.isArray(data)) {
    return data.map(item => sanitizeRequestData(item));
  }
  
  if (typeof data === 'object' && data !== null) {
    const sanitized: any = {};
    for (const [key, value] of Object.entries(data)) {
      sanitized[key] = sanitizeRequestData(value);
    }
    return sanitized;
  }
  
  return data;
};

export default api;