'use client';

import React, { useState, useEffect } from 'react';
import { useSnowfall } from '@/contexts/SnowfallContext';
import './SnowfallToggle.css';

export default function SnowfallToggle() {
  const { snowfallEnabled, toggleSnowfall, isPeriodActive } = useSnowfall();
  const [isMounted, setIsMounted] = useState(false);

  // Предотвращаем hydration error - рендерим только на клиенте
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Скрываем переключатель, если период не активен или компонент еще не смонтирован
  if (!isMounted || !isPeriodActive) {
    return null;
  }

  return (
    <button
      className="snowfall-toggle"
      onClick={toggleSnowfall}
      aria-label={snowfallEnabled ? 'Выключить снег' : 'Включить снег'}
      title={snowfallEnabled ? 'Выключить снег' : 'Включить снег'}
    >
      {snowfallEnabled ? (
        <i className="fas fa-snowflake" />
      ) : (
        <i className="far fa-snowflake" />
      )}
    </button>
  );
}
