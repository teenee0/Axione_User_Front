'use client';

import { useMemo } from 'react';
import { getImageUrl } from '@/utils/getImageUrl';
import { ENV_CONFIG } from '@/config/environment';

export const useFileUtils = () => {
  const utils = useMemo(() => ({
    getImageUrl: (imagePath: string | null | undefined): string => {
      if (!imagePath) return '';
      
      if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
        return imagePath;
      }
      
      const cleanPath = imagePath.startsWith('/') ? imagePath.slice(1) : imagePath;
      return `${ENV_CONFIG.MEDIA_BASE_URL}/${cleanPath}`;
    },
    
    getFileUrl: (filePath: string | null | undefined): string => {
      return getImageUrl(filePath);
    },
    
    getBackgroundImageUrl: (imagePath: string | null | undefined): string => {
      const url = getImageUrl(imagePath);
      return url ? `url(${url})` : '';
    },
  }), []);

  return utils;
};

