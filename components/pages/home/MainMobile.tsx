'use client';

import React, { useState, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import ProductCard from '@/components/ui/ProductCard';
import Loader from '@/components/ui/Loader';
import TextType from '@/components/ui/TextType';
import LogoLoop from '@/components/ui/LogoLoop';
import { FaSearch } from 'react-icons/fa';
import styles from './MainMobile.module.css';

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

interface MainMobileProps {
  initialProducts?: Product[];
  initialError?: string | null;
}

export default function MainMobile({ initialProducts = [], initialError = null }: MainMobileProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(initialError);
  const [searchQuery, setSearchQuery] = useState('');
  const servicesScrollRef = useRef<HTMLDivElement>(null); // Для горизонтального скролла на мобильных

  const currentUrl = typeof window !== 'undefined' ? `${window.location.origin}${pathname}` : '';

  const services = [
    {
      id: 1,
      icon: 'fa-shopping-bag',
      title: 'Маркетплейс',
      description: 'Широкий ассортимент товаров',
      link: '/business-categories',
      gradient: 'marketplaceGradient',
      available: true
    },
    {
      id: 2,
      icon: 'fa-utensils',
      title: 'Рестораны',
      description: 'Закажите еду из лучших ресторанов города',
      gradient: 'restaurantsGradient',
      available: false
    },
    {
      id: 3,
      icon: 'fa-store',
      title: 'Сайты бизнесов',
      description: 'Персональные страницы для вашего бизнеса',
      gradient: 'businessGradient',
      available: false
    },
    {
      id: 4,
      icon: 'fa-building',
      title: 'ТРЦ',
      description: 'Торгово-развлекательные центры в вашем городе',
      gradient: 'trcGradient',
      available: false
    },
    {
      id: 5,
      icon: 'fa-briefcase',
      title: 'Для Бизнеса',
      description: 'Решения и инструменты для развития вашего бизнеса',
      gradient: 'businessSolutionsGradient',
      available: false
    },
    {
      id: 6,
      icon: 'fa-route',
      title: 'Item Route',
      description: 'Создай путь покупок для своего города',
      gradient: 'itemRouteGradient',
      available: false
    }
  ];

  // Данные уже загружены на сервере (SSR), useEffect не нужен
  // Оставляем только для случаев, когда нужно обновить данные на клиенте

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/business-categories?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className={styles.mainPage}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            <span className={styles.heroTitleMain}>
              <TextType
                text="Все в одном месте"
                as="span"
                typingSpeed={100}
                initialDelay={500}
                pauseDuration={9000}
                showCursor={true}
                cursorCharacter="_"
                cursorBlinkDuration={0.8}
                loop={true}
              />
            </span>
            <span className={styles.heroTitleSub}>товары, еда и бизнесы</span>
          </h1>
          <p className={styles.heroDescription}>
            Откройте для себя лучшие товары, рестораны и бизнес-платформы в одном удобном месте. Быстро, просто и эффективно.
          </p>
          <form className={styles.searchBar} onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Поиск товаров, ресторанов..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit">
              <FaSearch />
            </button>
          </form>
        </div>
      </section>

      {/* Advertisement Logos Loop */}
      <section className={styles.advertisementLogosSection}>
        <LogoLoop
          logos={[
            { src: 'https://placehold.co/250x400/', alt: 'Advertisement 1', href: '#' },
            { src: 'https://placehold.co/250x400/', alt: 'Advertisement 2', href: '#' },
            { src: 'https://placehold.co/250x400/', alt: 'Advertisement 3', href: '#' },
            { src: 'https://placehold.co/250x400/', alt: 'Advertisement 4', href: '#' },
            { src: 'https://placehold.co/250x400/', alt: 'Advertisement 5', href: '#' },
            { src: 'https://placehold.co/250x400/', alt: 'Advertisement 6', href: '#' }
          ]}
          speed={80}
          direction="left"
          logoHeight={200}
          logoWidth={300}
          gap={16}
          pauseOnHover={true}
          fadeOut={false}
          scaleOnHover={true}
          ariaLabel="Рекламные партнеры"
        />
      </section>

      {/* Services Section */}
      <section className={styles.servicesSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.sectionTitleIcon}>
              <i className="fas fa-store"></i>
            </span>
            Наши сервисы
          </h2>
        </div>
        <div className={styles.servicesCarouselWrapper}>
          <div 
            className={styles.servicesScroll}
            ref={servicesScrollRef}
          >
            <div className={styles.servicesGrid}>
              {services.map((service) => (
                <Link
                  key={service.id}
                  href={service.available && service.link ? service.link : '#'}
                  className={`${styles.serviceCard} ${styles[service.gradient]}`}
                  onClick={(e) => {
                    if (!service.available) {
                      e.preventDefault();
                    }
                  }}
                >
                  <div className={styles.serviceCardBackground}></div>
                  <div className={styles.serviceCardContent}>
                    <div className={styles.serviceIcon}>
                      <i className={`fas ${service.icon}`}></i>
                    </div>
                    <h3 className={styles.serviceTitle}>{service.title}</h3>
                    <p className={styles.serviceDescription}>{service.description}</p>
                    {service.available ? (
                      <div className={styles.serviceLink}>
                        Перейти
                        <i className="fas fa-arrow-right"></i>
                      </div>
                    ) : (
                      <div className={`${styles.serviceLink} ${styles.serviceLinkComingSoon}`}>
                        Скоро
                        <i className="fas fa-clock"></i>
                      </div>
                    )}
                  </div>
                  <div className={styles.serviceCardOverlay}></div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Marketplace Products Section */}
      <section className={styles.marketplaceSection}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionHeaderContent}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.sectionTitleIcon}>
                <i className="fas fa-shopping-bag"></i>
              </span>
              Рекомендуем для вас
            </h2>
            <p className={styles.sectionSubtitle}>
              Товары, блюда и бизнесы, которые могут вас заинтересовать
            </p>
          </div>
        </div>

        {loading && products.length === 0 ? (
          <div className={styles.loaderContainer}>
            <Loader />
          </div>
        ) : error ? (
          <div className={styles.errorMessage}>
            <i className="fas fa-exclamation-circle"></i>
            <p>{error}</p>
          </div>
        ) : products.length > 0 ? (
          <div className={styles.productsGrid}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className={styles.noProducts}>
            <i className="fas fa-box-open"></i>
            <p>Товары пока не добавлены</p>
          </div>
        )}
      </section>
    </div>
  );
}

