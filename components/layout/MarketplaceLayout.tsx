'use client';

import { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import CookieConsent from './CookieConsent';
import TokenRefreshManager from '../wrappers/TokenRefreshManager';
import SnowfallEffect from '../ui/SnowfallEffect';
import TooManyRequestsModalManager from '../ui/TooManyRequestsModalManager';
import CityRequiredWrapper from '../wrappers/CityRequiredWrapper';

interface MarketplaceLayoutProps {
  children: ReactNode;
}

export default function MarketplaceLayout({ children }: MarketplaceLayoutProps) {
  return (
    <>
      <TokenRefreshManager />
      <SnowfallEffect />
      <TooManyRequestsModalManager />
      <Header />
      <div className="content-wrapper">
        <CityRequiredWrapper>
          {children}
        </CityRequiredWrapper>
      </div>
      <Footer />
      <CookieConsent />
    </>
  );
}

