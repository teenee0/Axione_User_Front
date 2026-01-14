# План миграции маркетплейса на Next.js с SSR

## Цель
Вынести маркетплейс-часть приложения (строки 284-340 из App.jsx) в отдельное Next.js приложение с поддержкой Server-Side Rendering (SSR).

## Структура миграции

### ✅ Этап 1: Базовая инфраструктура (Завершено)
- [x] Создано Next.js приложение с TypeScript
- [x] Настроена конфигурация окружения (`config/environment.ts`)
- [x] Создан API клиент для клиентской стороны (`lib/api/client.ts`)
- [x] Создан API клиент для серверной стороны (`lib/api/server.ts`)
- [x] Настроен middleware для аутентификации (`middleware.ts`)
- [x] Мигрированы контексты (ThemeContext, SnowfallContext, TooManyRequestsContext)

### 🔄 Этап 2: Layout компоненты (В процессе)
- [ ] Header компонент
- [ ] Footer компонент
- [ ] CookieConsent компонент
- [ ] CityRequiredWrapper компонент
- [ ] ResponsiveRoute компонент
- [ ] TokenRefreshManager компонент
- [ ] SnowfallEffect компонент
- [ ] TooManyRequestsModalManager компонент

### ⏳ Этап 3: Страницы Next.js
- [ ] Главная страница (`/`) - Main/MainMobile
- [ ] Регистрация/Логин (`/registration-login`) - AuthPage
- [ ] Сброс пароля (`/password-reset`) - PasswordReset
- [ ] Маркетплейс (`/marketplace`) - Marketplace
- [ ] Категории маркетплейса (`/marketplace/categories`) - MarketplaceCategories
- [ ] Дочерние категории (`/marketplace/categories/:pk`) - ChildCategories
- [ ] Продукты категории (`/marketplace/categories/:pk/products`) - ProductsPage
- [ ] Детали продукта (`/marketplace/products/:pk`) - ProductDetail
- [ ] Категории бизнеса (`/business-categories`) - BusinessCategories
- [ ] Приглашение сотрудника (`/invite/employee/:token`) - EmployeeInvite
- [ ] Политика конфиденциальности (`/privacy`) - PrivacyPolicy
- [ ] Личный кабинет (`/account`) - AccountPage/AccountPageMobile (приватная)

### ⏳ Этап 4: SSR для страниц с данными
- [ ] Настроить Server Components для статических данных
- [ ] Использовать getServerSideProps для динамических данных
- [ ] Реализовать кэширование где необходимо

### ⏳ Этап 5: Стили и ассеты
- [ ] Перенести CSS модули
- [ ] Перенести глобальные стили
- [ ] Перенести изображения и иконки
- [ ] Настроить оптимизацию изображений Next.js

## Структура маршрутов Next.js

```
app/
├── layout.tsx                    # Корневой layout с провайдерами
├── page.tsx                      # Главная страница (/)
├── registration-login/
│   └── page.tsx                  # Страница авторизации
├── password-reset/
│   └── page.tsx                  # Сброс пароля
├── marketplace/
│   ├── page.tsx                  # Главная маркетплейса
│   ├── categories/
│   │   ├── page.tsx              # Список категорий
│   │   └── [pk]/
│   │       ├── page.tsx          # Дочерние категории
│   │       └── products/
│   │           └── page.tsx      # Продукты категории
│   └── products/
│       └── [pk]/
│           └── page.tsx          # Детали продукта
├── business-categories/
│   └── page.tsx                  # Категории бизнеса
├── invite/
│   └── employee/
│       └── [token]/
│           └── page.tsx          # Приглашение сотрудника
├── privacy/
│   └── page.tsx                  # Политика конфиденциальности
└── account/
    └── page.tsx                  # Личный кабинет (приватная)
```

## Компоненты для миграции

### Layout компоненты
- `components/layout/Header.tsx`
- `components/layout/Footer.tsx`
- `components/layout/CookieConsent.tsx`

### Wrapper компоненты
- `components/wrappers/CityRequiredWrapper.tsx`
- `components/wrappers/ResponsiveRoute.tsx`
- `components/wrappers/TokenRefreshManager.tsx`

### UI компоненты
- `components/ui/SnowfallEffect.tsx`
- `components/ui/TooManyRequestsModal.tsx`
- `components/ui/CitySelector.tsx`
- `components/ui/CitySelectModal.tsx`
- И другие компоненты по мере необходимости

## Особенности SSR

1. **Server Components**: Использовать для статического контента
2. **Client Components**: Использовать для интерактивных элементов (с 'use client')
3. **getServerSideProps**: Для динамических данных, требующих SSR
4. **Кэширование**: Настроить revalidate для страниц с данными

## Следующие шаги

1. Завершить миграцию layout компонентов
2. Создать базовые страницы Next.js
3. Настроить SSR для страниц с данными
4. Перенести стили и ассеты
5. Протестировать все маршруты
6. Оптимизировать производительность

