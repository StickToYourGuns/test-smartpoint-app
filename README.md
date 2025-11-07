# SmartPoint Test App

Веб-приложение с несколькими страницами: Пользователи и Избранное. Переход между страницами выполняется в Меню, нажатием на соответствующие пункты.

## Технологии

- Vue 3 + Composition API
- Vite
- Axios
- Pinia
- PrimeVue
- PrimeFlex
- PrimeIcons
- SCSS

## Структура проекта

```
src/
├── api/             # Запросы
├── assets/          # Статические ресурсы
│   └── styles/      # SCSS стили
├── components/      # Vue компоненты\шаблоны страниц
├── composables/     # Сервисы
├── router/          # Роутинг
├── stores/          # Состояние
├── types/           # Типы и интерфесы
├── views/           # Страницы приложения
```

## Основное

- Загрузка пользователей с API
- Система избранного в localStorage
- Responsive дизайн на PrimeFlex
- Обработка ошибок с Toast
- Реактивный стор на Pinia
- Навигация и layout
- TypeScript + строгая типизация (по привычке)

## Установка и запуск

```bash
# Установка зависимостей
npm install

# Запуск в режиме разработки
npm run dev

# Сборка для production
npm run build
```