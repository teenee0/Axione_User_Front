'use client';

import { useEffect } from 'react';

export default function ThemeBody() {
  useEffect(() => {
    // Добавляем класс marketplace-theme к body
    document.body.classList.add('marketplace-theme');
    
    return () => {
      document.body.classList.remove('marketplace-theme');
    };
  }, []);

  return null;
}

