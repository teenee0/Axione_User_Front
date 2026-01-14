'use client';

import React, { useState, useEffect } from 'react';
import Snowfall from 'react-snowfall';
import { useSnowfall } from '@/contexts/SnowfallContext';

export default function SnowfallEffect() {
  const { snowfallEnabled } = useSnowfall();
  const [isMounted, setIsMounted] = useState(false);

  // Предотвращаем hydration error - рендерим только на клиенте
  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted || !snowfallEnabled) {
    return null;
  }

  return (
    <Snowfall
      color="#ffffff"
      snowflakeCount={100}
      speed={[0.5, 2]}
      wind={[-0.5, 1.5]}
      radius={[0.5, 2]}
      style={{
        position: 'fixed',
        width: '100%',
        height: '100%',
        zIndex: 9999,
        pointerEvents: 'none',
      }}
    />
  );
}

