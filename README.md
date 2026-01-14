# VendorVillage Marketplace - Next.js приложение

Маркетплейс-часть приложения VendorVillage, мигрированная на Next.js с поддержкой Server-Side Rendering (SSR).

## Текущий статус миграции

### ✅ Завершено

1. **Базовая инфраструктура**
   - Создано Next.js приложение с TypeScript
   - Настроена конфигурация окружения
   - Созданы API клиенты (клиентский и серверный)
   - Настроен middleware для аутентификации

2. **Контексты**
   - ThemeContext - управление темой (светлая/темная)
   - SnowfallContext - управление эффектом снега
   - TooManyRequestsContext - обработка ошибок 429

3. **Базовая структура**
   - Корневой layout с провайдерами
   - Базовая главная страница
   - MarketplaceLayout компонент

3. **Layout компоненты**
   - ✅ Header - базовая версия создана
   - ✅ Footer - базовая версия создана
   - ✅ CookieConsent - мигрирован

4. **Wrapper компоненты**
   - ✅ CityRequiredWrapper - мигрирован
   - ✅ ResponsiveRoute - мигрирован
   - ✅ TokenRefreshManager - мигрирован

5. **UI компоненты**
   - ✅ SnowfallEffect - мигрирован
   - ✅ TooManyRequestsModalManager - мигрирован
   - ✅ ProductCard, Loader, TextType, LogoLoop - базовые версии созданы
   - ✅ CitySelector, ThemeToggle, SnowfallToggle - созданы

6. **Хуки**
   - ✅ useAuth - мигрирован
   - ✅ useCity - мигрирован
   - ✅ useIsMobile - мигрирован

### 🔄 В процессе

### ⏳ Следующие шаги

1. Создать все страницы Next.js согласно структуре маршрутов:
   - `/registration-login` - авторизация
   - `/marketplace` - маркетплейс
   - `/marketplace/categories` - категории
   - `/marketplace/products/[pk]` - детали продукта
   - `/account` - личный кабинет (приватная)
   - И другие маршруты

2. Настроить SSR для страниц с данными (Server Components или getServerSideProps)

3. Улучшить стили и перенести ассеты из оригинального приложения

4. Добавить полную функциональность компонентов (например, поиск в Header)

## Структура проекта

```
vendorvillage-marketplace/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Корневой layout
│   ├── page.tsx                 # Главная страница
│   └── [другие страницы]        # Остальные маршруты
├── components/                  # React компоненты
│   ├── layout/                  # Layout компоненты
│   ├── pages/                   # Компоненты страниц
│   ├── ui/                      # UI компоненты
│   └── wrappers/                # Wrapper компоненты
├── contexts/                     # React контексты
├── lib/                         # Утилиты и библиотеки
│   └── api/                     # API клиенты
├── config/                      # Конфигурация
│   └── environment.ts           # Настройки окружения
└── middleware.ts                # Next.js middleware
```

## Установка и запуск

```bash
# Установка зависимостей
npm install

# Разработка (порт 3001)
npm run dev

# Сборка для продакшена
npm run build

# Запуск продакшен версии (порт 3001)
npm start
```

**Примечание:** Приложение запускается на порту **3001** вместо стандартного 3000, чтобы избежать конфликтов с другими приложениями.

## Переменные окружения

Создайте файл `.env.local`:

```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000
NEXT_PUBLIC_MEDIA_BASE_URL=http://127.0.0.1:8000
NEXT_PUBLIC_APP_ENV=development
```

## Особенности

- **SSR**: Поддержка Server-Side Rendering для улучшения SEO и производительности
- **TypeScript**: Полная типизация для надежности кода
- **Аутентификация**: Middleware для защиты приватных маршрутов
- **Темы**: Поддержка светлой и темной темы
- **Адаптивность**: Responsive дизайн для мобильных и десктопных устройств

## Документация

Подробный план миграции см. в [MIGRATION_PLAN.md](./MIGRATION_PLAN.md)
