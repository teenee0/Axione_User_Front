# Стили для копирования

Для завершения реализации главной страницы необходимо скопировать CSS стили из оригинального проекта:

## Файлы для копирования:

1. **Main.module.css** - из `FrontendVendor/vendorvillagefront/src/pages/Main/Main.module.css`
   - Скопировать в `FrontendVendor/vendorvillage-marketplace/components/pages/Main.module.css`

2. **MainMobile.module.css** - из `FrontendVendor/vendorvillagefront/src/pages/Main/MainMobile.module.css`
   - Скопировать в `FrontendVendor/vendorvillage-marketplace/components/pages/MainMobile.module.css`

3. **LogoLoop.module.css** - из `FrontendVendor/vendorvillagefront/src/components/LogoLoop/LogoLoop.module.css`
   - Скопировать в `FrontendVendor/vendorvillage-marketplace/components/ui/LogoLoop.module.css`

## Также нужно создать LogoLoop компонент:

Компонент LogoLoop уже создан как заглушка. Нужно реализовать полную версию на основе оригинального компонента из `FrontendVendor/vendorvillagefront/src/components/LogoLoop/LogoLoop.jsx`.

## Глобальные стили:

Убедитесь, что в `app/globals.css` добавлены CSS переменные из оригинального `index.css`:
- `--onyx-midnight`
- `--obsidian-elite`
- `--phantom-noir`
- `--gilded-shadow`
- `--platinum-gleam`
- `--silver-whisper`
- `--palladium-mist`
- `--royal-emerald`
- `--imperial-gold`
- `--velvet-ruby`
- `--luminous-sapphire`
- И другие переменные из оригинального проекта

