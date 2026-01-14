import { ENV_CONFIG } from '@/config/environment';

export const getImageUrl = (imagePath: string | null | undefined): string => {
  if (!imagePath) return '';
  
  // Если это уже полный URL, возвращаем как есть
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }
  
  // Если путь начинается с /, убираем его
  const cleanPath = imagePath.startsWith('/') ? imagePath.slice(1) : imagePath;
  
  // Возвращаем полный URL
  return `${ENV_CONFIG.MEDIA_BASE_URL}/${cleanPath}`;
};

