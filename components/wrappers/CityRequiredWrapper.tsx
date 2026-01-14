'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import axios from '@/lib/api/client';
import CitySelectModal from '../ui/CitySelectModal';
import { useCity } from '@/hooks/useCity';

interface CityRequiredWrapperProps {
  children: React.ReactNode;
}

export default function CityRequiredWrapper({ children }: CityRequiredWrapperProps) {
  const pathname = usePathname();
  const { selectedCity, setSelectedCity, isLoading } = useCity();
  const [showModal, setShowModal] = useState(false);
  const [cities, setCities] = useState<any[]>([]);
  const [userSelectedCity, setUserSelectedCity] = useState(false);

  const marketplacePages = [
    '/',
    '/marketplace',
    '/marketplace/categories',
    '/marketplace/products',
    '/business-categories'
  ];

  const isMarketplacePage = marketplacePages.some(page => 
    pathname.startsWith(page)
  );

  useEffect(() => {
    const loadCities = async () => {
      try {
        const countriesRes = await axios.get('api/countries/');
        if (countriesRes.data && countriesRes.data.length > 0) {
          const firstCountry = countriesRes.data[0];
          const citiesRes = await axios.get(`api/cities/?country=${firstCountry.id}`);
          setCities(citiesRes.data || []);
        }
      } catch (err) {
        console.error('Ошибка загрузки городов:', err);
      }
    };

    if (isMarketplacePage) {
      loadCities();
    }
  }, [isMarketplacePage]);

  useEffect(() => {
    if (!isLoading && isMarketplacePage && !selectedCity && cities.length > 0) {
      setShowModal(true);
      setUserSelectedCity(false);
      const capital = cities.find(city => city.is_capital);
      if (capital) {
        setSelectedCity(capital);
      } else if (cities.length > 0) {
        setSelectedCity(cities[0]);
      }
    } else if (selectedCity && showModal && userSelectedCity) {
      setShowModal(false);
    }
  }, [isLoading, isMarketplacePage, selectedCity, cities, setSelectedCity, showModal, userSelectedCity]);

  const handleSelectCity = (city: any) => {
    setUserSelectedCity(true);
    setSelectedCity(city);
    setShowModal(false);
  };

  const handleCloseModal = () => {
    if (!selectedCity && cities.length > 0) {
      const capital = cities.find(city => city.is_capital);
      if (capital) {
        setSelectedCity(capital);
      } else {
        setSelectedCity(cities[0]);
      }
    }
    setShowModal(false);
  };

  if (!isMarketplacePage) {
    return <>{children}</>;
  }

  if (isLoading) {
    return <>{children}</>;
  }

  return (
    <>
      {children}
      {showModal && (
        <CitySelectModal
          selectedCity={selectedCity}
          onSelectCity={handleSelectCity}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
}

