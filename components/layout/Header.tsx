'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './Header.module.css';
import CitySelector from '../ui/CitySelector';
import { useCity } from '@/hooks/useCity';
import ThemeToggle from '../ui/ThemeToggle';
import SnowfallToggle from '../ui/SnowfallToggle';
import { FaTimes } from 'react-icons/fa';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { selectedCity, setSelectedCity } = useCity();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get('search') as string;
    if (query?.trim()) {
      router.push(`/business-categories?search=${encodeURIComponent(query)}`);
      closeMobileMenu();
    }
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <nav className={styles.navbar}>
        <div className={styles.container}>
          {/* Desktop layout */}
          <div className={styles.desktopLayout}>
            <Link href="/" className={styles.brand}>
              <img 
                src="/logo.svg" 
                alt="A" 
                className={styles.logoIcon}
              />
              <span>xione</span>
            </Link>

            <div className={`${styles.navbarCollapse} ${isMobileMenuOpen ? styles.open : ''}`}>
              <ul className={styles.navbarNav}>
                <li className={styles.navItem}>
                  <Link href="/business-categories" className={styles.navLink}>Категории</Link>
                </li>
                <li className={styles.navItem}>
                  <Link href="/sites" className={styles.navLink}>Магазины</Link>
                </li>
              </ul>

              <form className={styles.searchForm} role="search" onSubmit={handleSearch}>
                <input 
                  className={styles.searchInput} 
                  type="text"
                  name="search"
                  placeholder="Поиск"
                  aria-label="Search" 
                />
                <button className={styles.searchButton} type="submit">
                  <i className="fas fa-search"></i> 
                </button>
              </form>

              <ul className={styles.navbarNav}>
                <li className={styles.navItem}>
                  <Link href="/cart" className={styles.navLink}>
                    <i className="fas fa-shopping-cart"></i> Корзина
                  </Link>
                </li>
                
                <li className={styles.navItem}>
                  <Link href="/account" className={styles.navLink}>
                    <i className="fas fa-user"></i> Аккаунт
                  </Link>
                </li>
                <li className={styles.navItem}>
                  <CitySelector selectedCity={selectedCity} onSelectCity={setSelectedCity} />
                </li>
                <li className={styles.navItem}>
                  <ThemeToggle />
                </li>
                <li className={styles.navItem}>
                  <SnowfallToggle />
                </li>
              </ul>
            </div>
          </div>

          {/* Mobile layout */}
          <div className={styles.mobileLayout}>
            <button
              className={`${styles.navbarToggler} ${isMobileMenuOpen ? styles.open : ''}`}
              onClick={toggleMobileMenu}
              aria-label="Toggle navigation"
            >
              <i className="fas fa-bars"></i>
            </button>

            <form className={styles.mobileSearchForm} role="search" onSubmit={handleSearch}>
              <input 
                className={styles.mobileSearchInput} 
                type="text"
                name="search"
                placeholder="Поиск"
                aria-label="Search" 
              />
              <button className={styles.mobileSearchButton} type="submit">
                <i className="fas fa-search"></i> 
              </button>
            </form>

            <Link href="/" className={styles.mobileBrand}>
              <img 
                src="/logo.svg" 
                alt="A" 
                className={styles.logoIcon}
              />
              <span>xione</span>
            </Link>
          </div>

          {/* Mobile overlay */}
          {isMobileMenuOpen && (
            <div className={styles.mobileOverlay} onClick={closeMobileMenu}></div>
          )}

          {/* Mobile dropdown menu */}
          <div className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.mobileMenuOpen : ''}`}>
            <div className={styles.mobileMenuHeader}>
              <h2 className={styles.mobileMenuTitle}>Меню</h2>
              <button
                className={styles.mobileMenuClose}
                onClick={closeMobileMenu}
                aria-label="Закрыть меню"
              >
                <FaTimes />
              </button>
            </div>
            <ul className={styles.mobileNavList}>
              <li className={styles.mobileNavItem}>
                <Link href="/business-categories" className={styles.mobileNavLink} onClick={closeMobileMenu}>
                  <i className="fas fa-th-large"></i> Категории
                </Link>
              </li>
              <li className={styles.mobileNavItem}>
                <Link href="/sites" className={styles.mobileNavLink} onClick={closeMobileMenu}>
                  <i className="fas fa-store"></i> Магазины
                </Link>
              </li>
              <li className={styles.mobileNavItem}>
                <Link href="/cart" className={styles.mobileNavLink} onClick={closeMobileMenu}>
                  <i className="fas fa-shopping-cart"></i> Корзина
                </Link>
              </li>
              <li className={styles.mobileNavItem}>
                <Link href="/account" className={styles.mobileNavLink} onClick={closeMobileMenu}>
                  <i className="fas fa-user"></i> Аккаунт
                </Link>
              </li>
              <li className={styles.mobileNavItem}>
                <div className={styles.mobileNavLink}>
                  <CitySelector selectedCity={selectedCity} onSelectCity={setSelectedCity} />
                </div>
              </li>
              <li className={styles.mobileNavItem}>
                <div className={styles.mobileNavLink}>
                  <ThemeToggle />
                </div>
              </li>
              <li className={styles.mobileNavItem}>
                <div className={styles.mobileNavLink}>
                  <SnowfallToggle />
                </div>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
