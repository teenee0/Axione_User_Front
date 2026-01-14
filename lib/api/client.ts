// API клиент для Next.js с поддержкой SSR
import axios_base from 'axios';
import { ENV_CONFIG, logger } from '@/config/environment';

const API_URL = ENV_CONFIG.API_BASE_URL;

logger.debug('API Base URL:', API_URL);

// Создаем базовый экземпляр axios
export const axios = axios_base.create({
  baseURL: API_URL,
  withCredentials: true,
  timeout: 20000,
});

// Флаг для предотвращения множественных запросов обновления токена
let isRefreshing = false;
let failedQueue: Array<{ resolve: (token?: any) => void; reject: (error: any) => void }> = [];

// Очередь для обработки запросов во время обновления токена
const processQueue = (error: any, token: any = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  
  failedQueue = [];
};

// CSRF для Django (для клиентской стороны)
function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const m = document.cookie.match('(?:^|; )' + name.replace(/([$?*|{}\[\]\\\/\+^])/g, '\\$1') + '=([^;]*)');
  return m ? decodeURIComponent(m[1]) : null;
}

// Интерцептор запросов
axios.interceptors.request.use((config) => {
  const method = (config.method || 'get').toLowerCase();
  if (['post', 'put', 'patch', 'delete'].includes(method)) {
    const csrf = getCookie('csrftoken');
    if (csrf) config.headers['X-CSRFToken'] = csrf;
  }
  return config;
});

// Список публичных эндпоинтов
const publicEndpoints = [
  'accounts/api/auth/login/',
  'accounts/api/auth/register/',
  'accounts/api/auth/verify-email/',
  'accounts/api/auth/password-reset/',
  'accounts/api/auth/password-reset-confirm/',
  'accounts/api/auth/resend-code/',
  'accounts/api/auth/google/',
  'accounts/api/auth/telegram/',
  'accounts/api/token/refresh/',
];

const isPublicEndpoint = (url?: string): boolean => {
  if (!url) return false;
  return publicEndpoints.some(endpoint => url.includes(endpoint));
};

// Интерцептор ответов для автоматического обновления токенов
axios.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Если ошибка 401 и это не запрос обновления токена или публичный эндпоинт
    if (error.response?.status === 401 && !originalRequest._retry && !isPublicEndpoint(originalRequest.url)) {
      if (isRefreshing) {
        // Если уже идет обновление токена, добавляем запрос в очередь
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(() => {
          return axios(originalRequest);
        }).catch(err => {
          return Promise.reject(err);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // Пытаемся обновить токен
        const refreshResponse = await axios.post('accounts/api/token/refresh/', {}, {
          withCredentials: true
        });

        if (refreshResponse.status === 200) {
          processQueue(null, refreshResponse.data);
          return axios(originalRequest);
        }
      } catch (refreshError: any) {
        processQueue(refreshError, null);
        
        // Список публичных страниц
        const publicPages = [
          '/registration-login',
          '/password-reset',
          '/privacy',
          '/',
          '/marketplace',
          '/business-categories',
          '/invite'
        ];
        
        if (typeof window !== 'undefined') {
          const currentPath = window.location.pathname;
          const isPublicPage = publicPages.some(page => 
            currentPath === page || currentPath.startsWith(page + '/')
          );
          
          // На публичных страницах просто игнорируем ошибку 401/400
          // Это нормально, так как пользователь может быть не авторизован
          if (isPublicPage) {
            return Promise.reject(refreshError);
          }
          
          // На приватных страницах редиректим на логин
          if (!isPublicPage) {
            window.location.href = '/registration-login';
          }
        }
        
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    // Если ошибка 429 (Too Many Requests)
    if (error.response?.status === 429) {
      const retryAfter = error.response.headers['retry-after'] || 
                        error.response.headers['Retry-After'] || 
                        null;
      
      const retryRequest = () => {
        return axios(originalRequest);
      };
      
      if (typeof window !== 'undefined' && (window as any).showTooManyRequestsModal) {
        (window as any).showTooManyRequestsModal(retryAfter, retryRequest);
      }
    }

    return Promise.reject(error);
  }
);

// Экспорт для удобства использования
export const apiClient = axios;

export default axios;

