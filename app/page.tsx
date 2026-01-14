import { Metadata } from 'next';
import MarketplaceLayout from '@/components/layout/MarketplaceLayout';
import MainPage from '@/components/pages/home/MainPage';
import { fetchServerData } from '@/lib/api/server';

export const metadata: Metadata = {
  title: 'Главная - VendorVillage Marketplace',
  description: 'Маркетплейс для уникальных товаров и местных продавцов',
};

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

interface ProductsResponse {
  products?: Product[];
  results?: Product[];
}

export default async function Home() {
  // Загружаем данные на сервере (SSR)
  let products: Product[] = [];
  let error: string | null = null;

  try {
    const data = await fetchServerData<ProductsResponse>(
      'marketplace/api/products/?page_size=8&sort=-created_at'
    );
    products = data.products || data.results || [];
  } catch (err: any) {
    console.error('Ошибка загрузки товаров на сервере:', err);
    error = err.message || 'Произошла ошибка при загрузке товаров';
  }

  return (
    <MarketplaceLayout>
      <MainPage initialProducts={products} initialError={error} />
    </MarketplaceLayout>
  );
}
