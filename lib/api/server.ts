// API клиент для серверной стороны (SSR)
import axios_base from 'axios';
import { ENV_CONFIG } from '@/config/environment';
import { cookies } from 'next/headers';

const API_URL = ENV_CONFIG.API_BASE_URL;

// Создаем серверный экземпляр axios для SSR
export const createServerAxios = async () => {
  const cookieStore = await cookies();
  
  // Собираем все cookies в строку формата "key=value; key2=value2"
  const cookiePairs: string[] = [];
  cookieStore.getAll().forEach((cookie: { name: string; value: string }) => {
    cookiePairs.push(`${cookie.name}=${cookie.value}`);
  });
  const cookieHeader = cookiePairs.join('; ');

  const instance = axios_base.create({
    baseURL: API_URL,
    timeout: 20000,
    headers: cookieHeader ? {
      Cookie: cookieHeader,
    } : {},
    withCredentials: true,
  });

  return instance;
};

// Утилита для получения данных на сервере
export async function fetchServerData<T>(
  endpoint: string,
  options?: {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    data?: any;
    headers?: Record<string, string>;
  }
): Promise<T> {
  const axios = await createServerAxios();
  
  try {
    const response = await axios({
      url: endpoint,
      method: options?.method || 'GET',
      data: options?.data,
      headers: options?.headers,
    });
    
    return response.data;
  } catch (error: any) {
    console.error(`Error fetching ${endpoint}:`, error.response?.data || error.message);
    throw error;
  }
}

