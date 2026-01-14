'use client';

import React from 'react';
import { useIsMobile } from '@/hooks/useIsMobile';

interface ResponsiveRouteProps {
  desktopComponent: React.ComponentType<any>;
  mobileComponent?: React.ComponentType<any>;
  breakpoint?: number;
  desktopProps?: Record<string, any>;
  mobileProps?: Record<string, any>;
  [key: string]: any;
}

export default function ResponsiveRoute({ 
  desktopComponent: DesktopComponent, 
  mobileComponent: MobileComponent, 
  breakpoint = 768,
  desktopProps = {},
  mobileProps = {},
  ...commonProps 
}: ResponsiveRouteProps) {
  const isMobile = useIsMobile(breakpoint);

  const Component = isMobile && MobileComponent ? MobileComponent : DesktopComponent;
  const props = isMobile && MobileComponent ? { ...commonProps, ...mobileProps } : { ...commonProps, ...desktopProps };

  return <Component {...props} />;
}

