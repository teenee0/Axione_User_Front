'use client';

import React from 'react';
import './Loader.css';

interface LoaderProps {
  size?: 'small' | 'medium' | 'large';
}

export default function Loader({ size = 'medium' }: LoaderProps) {
  return (
    <div className={`loader loader-${size}`}>
      <div className="loader-spinner"></div>
    </div>
  );
}

