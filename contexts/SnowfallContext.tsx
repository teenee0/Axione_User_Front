'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface SnowfallContextType {
  snowfallEnabled: boolean;
  toggleSnowfall: () => void;
  isAutoMode: boolean;
  isPeriodActive: boolean;
}

const SnowfallContext = createContext<SnowfallContextType | undefined>(undefined);

export const useSnowfall = () => {
  const context = useContext(SnowfallContext);
  if (!context) {
    throw new Error('useSnowfall must be used within a SnowfallProvider');
  }
  return context;
};

const isInSnowPeriod = (): boolean => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentDate = now.getDate();
  
  if (currentMonth === 11 && currentDate >= 18) {
    return true;
  }
  
  if (currentMonth === 0 && currentDate <= 14) {
    return true;
  }
  
  return false;
};

export const SnowfallProvider = ({ children }: { children: React.ReactNode }) => {
  const isPeriodActive = isInSnowPeriod();

  const getInitialSnowfall = (): boolean => {
    if (typeof window === 'undefined') return false;
    
    if (!isPeriodActive) {
      localStorage.removeItem('snowfallEnabled');
      return false;
    }

    const savedSnowfall = localStorage.getItem('snowfallEnabled');
    
    if (savedSnowfall !== null) {
      return savedSnowfall === 'true';
    }
    
    return isPeriodActive;
  };

  const [snowfallEnabled, setSnowfallEnabled] = useState(getInitialSnowfall);
  const [isAutoMode, setIsAutoMode] = useState(() => {
    if (typeof window === 'undefined') return true;
    
    if (!isPeriodActive) {
      return true;
    }
    return localStorage.getItem('snowfallEnabled') === null;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const checkPeriod = () => {
      const shouldBeActive = isInSnowPeriod();
      
      if (!shouldBeActive) {
        setSnowfallEnabled(false);
        setIsAutoMode(true);
        localStorage.removeItem('snowfallEnabled');
        return;
      }

      if (!isAutoMode) {
        return;
      }

      setSnowfallEnabled(shouldBeActive);
    };

    checkPeriod();

    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    const msUntilMidnight = tomorrow.getTime() - now.getTime();

    let intervalId: NodeJS.Timeout | null = null;
    
    const timeoutId = setTimeout(() => {
      checkPeriod();
      intervalId = setInterval(() => {
        checkPeriod();
      }, 24 * 60 * 60 * 1000);
    }, msUntilMidnight);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isAutoMode]);

  const toggleSnowfall = () => {
    if (typeof window === 'undefined') return;
    
    const currentPeriodActive = isInSnowPeriod();
    if (!currentPeriodActive) {
      return;
    }

    setSnowfallEnabled((prev) => {
      const newValue = !prev;
      localStorage.setItem('snowfallEnabled', newValue.toString());
      setIsAutoMode(false);
      return newValue;
    });
  };

  const value: SnowfallContextType = {
    snowfallEnabled: isPeriodActive ? snowfallEnabled : false,
    toggleSnowfall,
    isAutoMode,
    isPeriodActive,
  };

  return (
    <SnowfallContext.Provider value={value}>
      {children}
    </SnowfallContext.Provider>
  );
};

