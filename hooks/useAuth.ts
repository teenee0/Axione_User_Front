'use client';

import { useState, useEffect, useCallback } from 'react';
import axios from '@/lib/api/client';

interface User {
  id: number;
  email: string;
  first_name: string;
  [key: string]: any;
}

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  const checkAuth = useCallback(async () => {
    try {
      const response = await axios.get('accounts/api/auth/me/', {
        withCredentials: true
      });
      
      if (response.data.authenticated) {
        setIsAuthenticated(true);
        setUser(response.data.user);
        return true;
      } else {
        setIsAuthenticated(false);
        setUser(null);
        return false;
      }
    } catch (error) {
      console.error('Ошибка проверки аутентификации:', error);
      setIsAuthenticated(false);
      setUser(null);
      return false;
    }
  }, []);

  const refreshToken = useCallback(async () => {
    try {
      const response = await axios.post('accounts/api/token/refresh/', {}, {
        withCredentials: true
      });
      
      if (response.status === 200) {
        return true;
      }
      return false;
    } catch (error) {
      console.error('Ошибка обновления токена:', error);
      if ((error as any).response?.status === 401) {
        setIsAuthenticated(false);
        setUser(null);
      }
      return false;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await axios.post('accounts/api/auth/logout/', {}, { 
        withCredentials: true 
      });
    } catch (error) {
      console.error('Ошибка при выходе:', error);
    } finally {
      setIsAuthenticated(false);
      setUser(null);
      if (typeof window !== 'undefined') {
        window.location.href = '/registration-login';
      }
    }
  }, []);

  useEffect(() => {
    const initAuth = async () => {
      setIsLoading(true);
      await checkAuth();
      setIsLoading(false);
    };

    initAuth();
  }, [checkAuth]);

  return {
    isAuthenticated,
    isLoading,
    user,
    checkAuth,
    refreshToken,
    logout
  };
};

