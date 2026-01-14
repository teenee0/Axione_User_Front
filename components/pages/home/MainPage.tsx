'use client';

import React from 'react';
import ResponsiveRoute from '@/components/wrappers/ResponsiveRoute';
import MainDesktop from './MainDesktop';
import MainMobile from './MainMobile';

interface Product {
  id: number;
  name: string;
  min_price: number;
  max_price: number;
  default_variant?: {
    price: number;
    current_price: number;
    discount: string;
  };
  main_image?: {
    image: string;
  };
  business_name: string;
  business_logo?: string;
  [key: string]: any;
}

interface MainPageProps {
  initialProducts?: Product[];
  initialError?: string | null;
}

export default function MainPage({ initialProducts = [], initialError = null }: MainPageProps) {
  return (
    <ResponsiveRoute
      desktopComponent={MainDesktop}
      mobileComponent={MainMobile}
      desktopProps={{ initialProducts, initialError }}
      mobileProps={{ initialProducts, initialError }}
    />
  );
}
