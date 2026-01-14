'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useFileUtils } from '@/hooks/useFileUtils';
import './ProductCard.css';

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

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const { getImageUrl } = useFileUtils();
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  const goToProductPage = () => router.push(`/marketplace/products/${product.id}`);
  
  const handleAddToFavorites = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Add to favorites', product.id);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Add to cart', product.id);
  };

  const variant = product.default_variant;
  const mainImage = product.main_image;

  useEffect(() => {
    if (mainImage?.image) {
      const imageUrl = getImageUrl(mainImage.image);
      const img = new Image();
      
      img.onload = () => {
        setImageLoading(false);
        setImageError(false);
      };
      
      img.onerror = () => {
        setImageError(true);
        setImageLoading(false);
      };
      
      img.src = imageUrl;
      
      if (img.complete) {
        setImageLoading(false);
        setImageError(false);
      } else {
        setImageLoading(true);
        setImageError(false);
      }
    } else {
      setImageLoading(false);
      setImageError(false);
    }
  }, [mainImage?.image, getImageUrl]);
  
  const hasDiscount = variant && parseFloat(variant.discount) > 0;
  const currentPrice = variant?.current_price || product.min_price;
  const originalPrice = parseFloat(variant?.price || product.min_price);
  const priceRange = product.min_price !== product.max_price 
    ? `${product.min_price.toLocaleString('ru-RU')} - ${product.max_price.toLocaleString('ru-RU')} ₸`
    : null;

  return (
    <div className="product-card" onClick={goToProductPage}>
      <div className="product-image">
        {mainImage?.image && !imageError ? (
          <>
            {imageLoading && (
              <div className="image-skeleton">
                <div className="skeleton-shimmer"></div>
              </div>
            )}
            <img
              src={getImageUrl(mainImage.image)}
              alt={product.name}
              loading="lazy"
              className={`product-img ${imageLoading ? 'image-hidden' : 'image-visible'}`}
              onLoad={() => setImageLoading(false)}
              onError={() => {
                setImageError(true);
                setImageLoading(false);
              }}
            />
          </>
        ) : (
          <div className="no-image" aria-hidden="true">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M4 16L8.5 10.5L11 13.5L14.5 9L20 16M4 16H20M4 16V4H20V16" strokeWidth="1.5" />
            </svg>
          </div>
        )}
        <button
          className="favorite-button"
          onClick={handleAddToFavorites}
          aria-label="Добавить в избранное"
        >
          ♡
        </button>
        {hasDiscount && (
          <div className="discount-badge">
            -{Math.round(parseFloat(variant.discount))}%
          </div>
        )}
      </div>
      <div className="product-list-info">
        <div className="price-section">
          <div className="current-price">
            {parseFloat(currentPrice.toString()).toLocaleString('ru-RU')} ₸
          </div>
          {priceRange && (
            <div className="price-range">
              {priceRange}
            </div>
          )}
        </div>
        
        <h3 className="product-name">{product.name}</h3>
        
        <div className="business-name">
          <span>{product.business_name}</span>
          {product.business_logo && (
            <img 
              src={getImageUrl(product.business_logo)} 
              alt={product.business_name}
              className="business-logo"
            />
          )}
        </div>
        
        <button
          className="add-to-cart-button"
          onClick={handleAddToCart}
          aria-label="Добавить в корзину"
        >
          В корзину
        </button>
      </div>
    </div>
  );
}
