import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Публичные маршруты, которые не требуют аутентификации
const publicRoutes = [
  '/',
  '/registration-login',
  '/password-reset',
  '/marketplace',
  '/marketplace/categories',
  '/business-categories',
  '/privacy',
  '/invite',
];

// Маршруты, которые требуют аутентификации
const privateRoutes = ['/account'];

// Маршруты, на которые не должны попадать авторизованные пользователи
const authOnlyPages = ['/registration-login', '/password-reset'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Проверяем наличие токена в cookies
  const accessToken = request.cookies.get('access_token')?.value;
  const isAuthenticated = !!accessToken;

  // Проверяем, является ли маршрут приватным
  const isPrivateRoute = privateRoutes.some(route => 
    pathname === route || pathname.startsWith(route + '/')
  );

  // Проверяем, является ли маршрут страницей только для неавторизованных
  const isAuthOnlyPage = authOnlyPages.some(page => pathname === page);

  // Если пользователь авторизован и пытается попасть на страницу входа/регистрации
  if (isAuthenticated && isAuthOnlyPage) {
    return NextResponse.redirect(new URL('/account', request.url));
  }

  // Если маршрут приватный и пользователь не авторизован
  if (isPrivateRoute && !isAuthenticated) {
    const redirectUrl = new URL('/registration-login', request.url);
    redirectUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(redirectUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};

