# Структура проекта VendorVillage Marketplace

## Обзор

Проект организован по принципу разделения на страницы и компоненты. Каждая страница имеет свою папку с компонентами.

## Структура директорий

```
vendorvillage-marketplace/
├── app/                          # Next.js App Router страницы
│   ├── page.tsx                  # Главная страница (/)
│   ├── layout.tsx                # Root layout
│   ├── globals.css               # Глобальные стили
│   ├── marketplace/              # Страница маркетплейса
│   │   ├── page.tsx
│   │   ├── categories/           # Категории маркетплейса
│   │   │   ├── page.tsx
│   │   │   └── [pk]/            # Дочерние категории
│   │   │       ├── page.tsx
│   │   │       └── products/   # Продукты категории
│   │   │           └── page.tsx
│   │   └── products/            # Страница продукта
│   │       └── [pk]/
│   │           └── page.tsx
│   ├── business-categories/      # Бизнес категории
│   │   └── page.tsx
│   ├── registration-login/       # Регистрация/Вход
│   │   └── page.tsx
│   ├── password-reset/          # Сброс пароля
│   │   └── page.tsx
│   ├── privacy/                 # Политика конфиденциальности
│   │   └── page.tsx
│   ├── invite/                  # Приглашение сотрудника
│   │   └── employee/
│   │       └── [token]/
│   │           └── page.tsx
│   └── account/                 # Личный кабинет (приватная)
│       └── page.tsx
│
├── components/                   # React компоненты
│   ├── layout/                   # Компоненты layout
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── MarketplaceLayout.tsx
│   │   ├── CookieConsent.tsx
│   │   └── ThemeBody.tsx
│   │
│   ├── pages/                    # Компоненты страниц
│   │   ├── home/                 # Главная страница
│   │   │   ├── MainPage.tsx      # Обертка страницы
│   │   │   ├── MainDesktop.tsx   # Десктопная версия
│   │   │   ├── MainMobile.tsx    # Мобильная версия
│   │   │   ├── Main.module.css
│   │   │   └── MainMobile.module.css
│   │   │
│   │   ├── marketplace/          # Компоненты маркетплейса
│   │   │   ├── MarketplacePage.tsx
│   │   │   ├── MarketplaceDesktop.tsx
│   │   │   └── MarketplaceMobile.tsx
│   │   │
│   │   ├── business-categories/  # Компоненты бизнес категорий
│   │   │   └── ...
│   │   │
│   │   └── marketplace/
│   │       ├── categories/       # Компоненты категорий
│   │       │   └── ...
│   │       └── products/        # Компоненты продуктов
│   │           └── ...
│   │
│   ├── ui/                       # Переиспользуемые UI компоненты
│   │   ├── ProductCard.tsx
│   │   ├── CitySelector.tsx
│   │   ├── ThemeToggle.tsx
│   │   ├── SnowfallToggle.tsx
│   │   ├── TextType.tsx
│   │   ├── LogoLoop.tsx
│   │   ├── Loader.tsx
│   │   └── ...
│   │
│   └── wrappers/                 # Обертки и HOC
│       ├── ResponsiveRoute.tsx
│       ├── CityRequiredWrapper.tsx
│       └── TokenRefreshManager.tsx
│
├── lib/                          # Библиотеки и утилиты
│   └── api/                      # API клиенты
│       ├── client.ts             # Клиентский API (для браузера)
│       └── server.ts             # Серверный API (для SSR)
│
├── hooks/                        # React хуки
│   ├── useAuth.ts
│   ├── useCity.ts
│   ├── useIsMobile.ts
│   └── useFileUtils.ts
│
├── contexts/                     # React контексты
│   ├── ThemeContext.tsx
│   ├── SnowfallContext.tsx
│   └── TooManyRequestsContext.tsx
│
├── config/                       # Конфигурация
│   └── environment.ts            # Настройки окружения
│
├── utils/                        # Утилиты
│   └── getImageUrl.ts
│
├── public/                       # Статические файлы
│   └── logo.svg
│
├── middleware.ts                  # Next.js middleware
├── next.config.ts                # Конфигурация Next.js
├── tsconfig.json                 # TypeScript конфигурация
└── package.json                  # Зависимости
```

## Принципы организации

### 1. Страницы (app/)
- Каждая страница имеет свой файл `page.tsx` в соответствующей папке
- Страницы используют Server Components для SSR по умолчанию
- Данные загружаются на сервере через `fetchServerData`

### 2. Компоненты страниц (components/pages/)
- Каждая страница имеет свою папку в `components/pages/`
- Структура папки страницы:
  - `{PageName}Page.tsx` - основной компонент страницы
  - `{PageName}Desktop.tsx` - десктопная версия
  - `{PageName}Mobile.tsx` - мобильная версия
  - `{PageName}.module.css` - стили для десктопа
  - `{PageName}Mobile.module.css` - стили для мобильной версии

### 3. UI компоненты (components/ui/)
- Переиспользуемые компоненты интерфейса
- Не зависят от конкретной страницы
- Могут использоваться на разных страницах

### 4. Layout компоненты (components/layout/)
- Компоненты для структуры страницы
- Header, Footer, общие layout'ы

### 5. Wrappers (components/wrappers/)
- Обертки и HOC для функциональности
- ResponsiveRoute, CityRequiredWrapper и т.д.

## Примеры использования

### Создание новой страницы

1. Создать папку в `app/`:
```bash
mkdir -p app/new-page
```

2. Создать `app/new-page/page.tsx`:
```tsx
import { Metadata } from 'next';
import MarketplaceLayout from '@/components/layout/MarketplaceLayout';
import NewPageComponent from '@/components/pages/new-page/NewPage';

export const metadata: Metadata = {
  title: 'Новая страница',
};

export default async function NewPage() {
  // SSR загрузка данных
  const data = await fetchServerData('api/endpoint');
  
  return (
    <MarketplaceLayout>
      <NewPageComponent data={data} />
    </MarketplaceLayout>
  );
}
```

3. Создать компоненты страницы:
```bash
mkdir -p components/pages/new-page
```

4. Создать файлы:
- `components/pages/new-page/NewPage.tsx`
- `components/pages/new-page/NewPageDesktop.tsx`
- `components/pages/new-page/NewPageMobile.tsx`
- `components/pages/new-page/NewPage.module.css`
- `components/pages/new-page/NewPageMobile.module.css`

## Именование

- **Файлы**: PascalCase для компонентов, kebab-case для страниц
- **Папки**: kebab-case
- **Компоненты**: PascalCase
- **Стили**: `ComponentName.module.css` для CSS Modules

## SSR и Client Components

- **Server Components** (по умолчанию): для загрузки данных, SEO
- **Client Components** (`'use client'`): для интерактивности, hooks, браузерных API

