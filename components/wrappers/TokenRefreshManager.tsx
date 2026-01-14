'use client';

import { useEffect, useRef } from 'react';
import { useAuth } from '@/hooks/useAuth';
import axios from '@/lib/api/client';

export default function TokenRefreshManager() {
  const { isAuthenticated, refreshToken } = useAuth();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isAuthenticated) {
      intervalRef.current = setInterval(async () => {
        try {
          console.log('Автоматическое обновление токена...');
          await refreshToken();
        } catch (error) {
          console.warn('Ошибка автоматического обновления токена:', error);
        }
      }, 15 * 60 * 1000); // 15 минут
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isAuthenticated, refreshToken]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleFocus = async () => {
      if (isAuthenticated) {
        try {
          await axios.get('accounts/api/auth/me/', { withCredentials: true });
        } catch (error: any) {
          if (error.response?.status === 401) {
            console.log('Токен истек, пытаемся обновить...');
            await refreshToken();
          }
        }
      }
    };

    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [isAuthenticated, refreshToken]);

  return null;
}

