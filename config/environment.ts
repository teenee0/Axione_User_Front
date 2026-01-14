// Конфигурация окружения для Next.js
const config = {
  development: {
    API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://127.0.0.1:8000',
    MEDIA_BASE_URL: process.env.NEXT_PUBLIC_MEDIA_BASE_URL || 'http://127.0.0.1:8000',
    APP_NAME: 'Axione Dev',
    DEBUG: true,
    LOG_LEVEL: 'debug' as const
  },
  production: {
    API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || 'https://api.vendorvillage.store',
    MEDIA_BASE_URL: process.env.NEXT_PUBLIC_MEDIA_BASE_URL || 'https://api.vendorvillage.store',
    APP_NAME: 'Axione',
    DEBUG: false,
    LOG_LEVEL: 'error' as const
  }
};

// Определяем текущее окружение
const getEnvironment = (): 'development' | 'production' => {
  if (process.env.NEXT_PUBLIC_APP_ENV) {
    return process.env.NEXT_PUBLIC_APP_ENV as 'development' | 'production';
  }
  
  return process.env.NODE_ENV === 'production' ? 'production' : 'development';
};

const currentEnv = getEnvironment();
const currentConfig = config[currentEnv];

// Экспортируем конфигурацию
export const ENV_CONFIG = {
  ...currentConfig,
  ENVIRONMENT: currentEnv,
  IS_DEVELOPMENT: currentEnv === 'development',
  IS_PRODUCTION: currentEnv === 'production'
};

// Утилиты для логирования
export const logger = {
  debug: (...args: any[]) => {
    if (ENV_CONFIG.DEBUG) {
      console.log('[DEBUG]', ...args);
    }
  },
  info: (...args: any[]) => {
    console.info('[INFO]', ...args);
  },
  warn: (...args: any[]) => {
    console.warn('[WARN]', ...args);
  },
  error: (...args: any[]) => {
    console.error('[ERROR]', ...args);
  }
};

export default ENV_CONFIG;

