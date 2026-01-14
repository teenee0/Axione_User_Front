import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Игнорируем предупреждение о middleware - это стандартный файл для Next.js
  experimental: {
    // Отключаем предупреждение о middleware
  },
};

export default nextConfig;
