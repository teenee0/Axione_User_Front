'use client';

import React, { useEffect } from 'react';
import { useTooManyRequests } from '@/contexts/TooManyRequestsContext';
import TooManyRequestsModal from './TooManyRequestsModal';

declare global {
  interface Window {
    showTooManyRequestsModal?: (retryAfterSeconds: number | null, retryFn: (() => Promise<any>) | null) => void;
  }
}

export default function TooManyRequestsModalManager() {
  const { isOpen, retryAfter, showModal, retryRequest } = useTooManyRequests();

  useEffect(() => {
    window.showTooManyRequestsModal = (retryAfterSeconds: number | null, retryFn: (() => Promise<any>) | null) => {
      showModal(retryAfterSeconds, retryFn);
    };

    return () => {
      delete window.showTooManyRequestsModal;
    };
  }, [showModal]);

  return (
    <TooManyRequestsModal
      isOpen={isOpen}
      retryAfter={retryAfter}
      onRetry={retryRequest}
    />
  );
}

