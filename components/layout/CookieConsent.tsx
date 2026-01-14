'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaTimes } from 'react-icons/fa';
import styles from './CookieConsent.module.css';

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const cookieConsent = localStorage.getItem('cookieConsent');
    const dismissedDate = localStorage.getItem('cookieConsentDismissed');
    
    if (cookieConsent === 'accepted' || cookieConsent === 'declined') {
      return;
    }
    
    if (dismissedDate) {
      const dismissed = new Date(dismissedDate);
      const now = new Date();
      const hoursDiff = (now.getTime() - dismissed.getTime()) / (1000 * 60 * 60);
      
      if (hoursDiff < 24) {
        return;
      }
    }
    
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleAccept = () => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('cookieConsent', 'accepted');
    localStorage.setItem('cookieConsentDate', new Date().toISOString());
    localStorage.removeItem('cookieConsentDismissed');
    setIsVisible(false);
  };

  const handleDecline = () => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('cookieConsent', 'declined');
    localStorage.setItem('cookieConsentDate', new Date().toISOString());
    localStorage.removeItem('cookieConsentDismissed');
    setIsVisible(false);
  };

  const handleClose = () => {
    if (typeof window === 'undefined') return;
    setIsVisible(false);
    localStorage.setItem('cookieConsentDismissed', new Date().toISOString());
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className={styles.cookieBanner}>
      <div className={styles.cookieContent}>
        <div className={styles.cookieIcon}>
          🍪
        </div>
        <div className={styles.cookieText}>
          <h3 className={styles.cookieTitle}>Мы используем файлы cookie</h3>
          <p className={styles.cookieDescription}>
            Мы используем файлы cookie для улучшения работы сайта, персонализации контента и анализа трафика. 
            Продолжая использовать наш сайт, вы соглашаетесь с использованием cookie. 
            Подробнее в нашей{' '}
            <Link href="/privacy" className={styles.cookieLink}>
              Политике конфиденциальности
            </Link>.
          </p>
        </div>
        <div className={styles.cookieActions}>
          <button 
            onClick={handleAccept} 
            className={`${styles.cookieButton} ${styles.acceptButton}`}
          >
            Принять
          </button>
          <button 
            onClick={handleDecline} 
            className={`${styles.cookieButton} ${styles.declineButton}`}
          >
            Отклонить
          </button>
          <button 
            onClick={handleClose} 
            className={styles.closeButton}
            aria-label="Закрыть"
          >
            <FaTimes />
          </button>
        </div>
      </div>
    </div>
  );
}

