'use client';

import { useState, useEffect } from 'react';

const CITY_STORAGE_KEY = 'selectedCity';

interface City {
  id: number;
  name: string;
  is_capital?: boolean;
  [key: string]: any;
}

export const useCity = () => {
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadCityFromStorage = (): City | null => {
    if (typeof window === 'undefined') return null;
    
    const savedCity = localStorage.getItem(CITY_STORAGE_KEY);
    if (savedCity) {
      try {
        return JSON.parse(savedCity);
      } catch (e) {
        console.error('Ошибка парсинга сохраненного города:', e);
        localStorage.removeItem(CITY_STORAGE_KEY);
        return null;
      }
    }
    return null;
  };

  useEffect(() => {
    const city = loadCityFromStorage();
    setSelectedCity(city);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === CITY_STORAGE_KEY || e.key === null) {
        const city = loadCityFromStorage();
        setSelectedCity(city);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    
    const interval = setInterval(() => {
      const city = loadCityFromStorage();
      if (!city && selectedCity) {
        setSelectedCity(null);
      } else if (city && (!selectedCity || city.id !== selectedCity.id)) {
        setSelectedCity(city);
      }
    }, 1000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, [selectedCity]);

  const updateCity = (city: City | null) => {
    setSelectedCity(city);
    if (typeof window !== 'undefined') {
      if (city) {
        localStorage.setItem(CITY_STORAGE_KEY, JSON.stringify(city));
      } else {
        localStorage.removeItem(CITY_STORAGE_KEY);
      }
    }
  };

  return {
    selectedCity,
    setSelectedCity: updateCity,
    isLoading
  };
};

