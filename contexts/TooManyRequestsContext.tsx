'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

interface TooManyRequestsContextType {
  isOpen: boolean;
  retryAfter: number | null;
  showModal: (retryAfterSeconds?: number | null, retryFn?: (() => Promise<any>) | null) => void;
  hideModal: () => void;
  retryRequest: () => Promise<void>;
}

const TooManyRequestsContext = createContext<TooManyRequestsContextType | null>(null);

export const useTooManyRequests = () => {
  const context = useContext(TooManyRequestsContext);
  if (!context) {
    throw new Error('useTooManyRequests must be used within TooManyRequestsProvider');
  }
  return context;
};

export const TooManyRequestsProvider = ({ children }: { children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [retryAfter, setRetryAfter] = useState<number | null>(null);
  const [retryFunction, setRetryFunction] = useState<(() => Promise<any>) | null>(null);

  const showModal = useCallback((retryAfterSeconds: number | null = null, retryFn: (() => Promise<any>) | null = null) => {
    setRetryAfter(retryAfterSeconds);
    setRetryFunction(() => retryFn || null);
    setIsOpen(true);
  }, []);

  const hideModal = useCallback(() => {
    setIsOpen(false);
    setRetryAfter(null);
    setRetryFunction(null);
  }, []);

  const retryRequest = useCallback(async () => {
    if (retryFunction) {
      hideModal();
      try {
        await retryFunction();
      } catch (error) {
        console.error('Ошибка при повторном запросе:', error);
      }
    }
  }, [retryFunction, hideModal]);

  return (
    <TooManyRequestsContext.Provider
      value={{
        isOpen,
        retryAfter,
        showModal,
        hideModal,
        retryRequest,
      }}
    >
      {children}
    </TooManyRequestsContext.Provider>
  );
};

