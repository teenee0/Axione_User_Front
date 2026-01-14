# Маршруты приложения (Routes)

В Next.js App Router маршруты определяются **структурой папок** в директории `app/`. Каждая папка с файлом `page.tsx` становится маршрутом.

## 📍 Текущие маршруты

### ✅ Реализованные

| Маршрут | Файл | Компонент | Статус |
|----------|------|-----------|--------|
| `/` | `app/page.tsx` | `components/pages/home/MainPage` | ✅ Готово |

### 📁 Структура папок (созданы, но не реализованы)

| Маршрут | Файл | Компонент | Статус |
|----------|------|-----------|--------|
| `/registration-login` | `app/registration-login/page.tsx` | - | ⏳ Нужно создать |
| `/password-reset` | `app/password-reset/page.tsx` | - | ⏳ Нужно создать |
| `/marketplace` | `app/marketplace/page.tsx` | - | ⏳ Нужно создать |
| `/marketplace/categories` | `app/marketplace/categories/page.tsx` | - | ⏳ Нужно создать |
| `/marketplace/categories/[pk]` | `app/marketplace/categories/[pk]/page.tsx` | - | ⏳ Нужно создать |
| `/marketplace/categories/[pk]/products` | `app/marketplace/categories/[pk]/products/page.tsx` | - | ⏳ Нужно создать |
| `/marketplace/products/[pk]` | `app/marketplace/products/[pk]/page.tsx` | - | ⏳ Нужно создать |
| `/business-categories` | `app/business-categories/page.tsx` | - | ⏳ Нужно создать |
| `/invite/employee/[token]` | `app/invite/employee/[token]/page.tsx` | - | ⏳ Нужно создать |
| `/privacy` | `app/privacy/page.tsx` | - | ⏳ Нужно создать |
| `/account` | `app/account/page.tsx` | - | ⏳ Нужно создать (приватная) |

## 🔐 Защита маршрутов

Защита маршрутов настроена в **`middleware.ts`**:

### Публичные маршруты (не требуют авторизации)
```typescript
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
```

### Приватные маршруты (требуют авторизации)
```typescript
const privateRoutes = ['/account'];
```

### Маршруты только для неавторизованных
```typescript
const authOnlyPages = ['/registration-login', '/password-reset'];
```

## 📂 Структура файлов

```
app/
├── page.tsx                          # / (главная)
├── registration-login/
│   └── page.tsx                      # /registration-login
├── password-reset/
│   └── page.tsx                      # /password-reset
├── marketplace/
│   ├── page.tsx                      # /marketplace
│   ├── categories/
│   │   ├── page.tsx                  # /marketplace/categories
│   │   └── [pk]/
│   │       ├── page.tsx              # /marketplace/categories/:pk
│   │       └── products/
│   │           └── page.tsx          # /marketplace/categories/:pk/products
│   └── products/
│       └── [pk]/
│           └── page.tsx              # /marketplace/products/:pk
├── business-categories/
│   └── page.tsx                      # /business-categories
├── invite/
│   └── employee/
│       └── [token]/
│           └── page.tsx              # /invite/employee/:token
├── privacy/
│   └── page.tsx                      # /privacy
└── account/
    └── page.tsx                      # /account (приватная)
```

## 🔄 Соответствие с оригинальным React Router

| React Router (старое) | Next.js App Router (новое) | Компонент |
|------------------------|----------------------------|-----------|
| `/` | `app/page.tsx` | `Main` / `MainMobile` |
| `/registration-login` | `app/registration-login/page.tsx` | `AuthPage` |
| `/password-reset` | `app/password-reset/page.tsx` | `PasswordReset` |
| `/marketplace` | `app/marketplace/page.tsx` | `Marketplace` |
| `/marketplace/categories` | `app/marketplace/categories/page.tsx` | `MarketplaceCategories` |
| `/marketplace/categories/:pk` | `app/marketplace/categories/[pk]/page.tsx` | `ChildCategories` |
| `/marketplace/categories/:pk/products` | `app/marketplace/categories/[pk]/products/page.tsx` | `ProductsPage` |
| `/marketplace/products/:pk` | `app/marketplace/products/[pk]/page.tsx` | `ProductDetail` |
| `/business-categories` | `app/business-categories/page.tsx` | `BusinessCategories` |
| `/invite/employee/:token` | `app/invite/employee/[token]/page.tsx` | `EmployeeInvite` |
| `/privacy` | `app/privacy/page.tsx` | `PrivacyPolicy` |
| `/account` | `app/account/page.tsx` | `AccountPage` / `AccountPageMobile` |

## 📝 Как создать новый маршрут

1. **Создать папку** в `app/` с именем маршрута:
   ```bash
   mkdir -p app/new-route
   ```

2. **Создать файл `page.tsx`**:
   ```tsx
   import { Metadata } from 'next';
   import MarketplaceLayout from '@/components/layout/MarketplaceLayout';
   import NewRouteComponent from '@/components/pages/new-route/NewRoute';

   export const metadata: Metadata = {
     title: 'Новый маршрут',
   };

   export default async function NewRoute() {
     // SSR загрузка данных
     return (
       <MarketplaceLayout>
         <NewRouteComponent />
       </MarketplaceLayout>
     );
   }
   ```

3. **Создать компоненты страницы** в `components/pages/new-route/`:
   - `NewRoute.tsx` - основной компонент
   - `NewRouteDesktop.tsx` - десктопная версия
   - `NewRouteMobile.tsx` - мобильная версия

4. **Обновить `middleware.ts`** если нужна защита маршрута

## 🎯 Динамические маршруты

Для динамических параметров используйте квадратные скобки `[param]`:

- `[pk]` - параметр `pk` (например, ID категории)
- `[token]` - параметр `token` (например, токен приглашения)

Доступ к параметрам в компоненте:
```tsx
export default async function Page({ params }: { params: { pk: string } }) {
  const { pk } = params;
  // ...
}
```

## 📚 Дополнительная информация

- **Layout**: Все страницы обернуты в `MarketplaceLayout` (Header, Footer, провайдеры)
- **SSR**: Страницы используют Server Components для SSR по умолчанию
- **Metadata**: SEO метаданные настраиваются через `export const metadata`
- **Middleware**: Защита маршрутов в `middleware.ts`

