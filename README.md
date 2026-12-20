# Компьютерная графика — интерактивный курс по КОМПАС-3D

![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9-3178C6?logo=typescript&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2.2-764ABC?logo=redux&logoColor=white)
![SCSS](https://img.shields.io/badge/SCSS-Modules-CC6699?logo=sass&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

Веб-приложение (мультимедийный программный комплекс) для изучения 3D-моделирования и инженерной графики в системе **КОМПАС-3D** по дисциплине «Компьютерная графика».

> Проект основан на открытом веб-курсе [`NotACat1/COMPASS-3D-courses-WEB`](https://github.com/NotACat1/COMPASS-3D-courses-WEB) (автор: NotACat, лицензия MIT). Учебные материалы в формате JSON/Markdown загружаются во время работы приложения из репозитория [`NotACat1/COMPASS-3D-courses`](https://github.com/NotACat1/COMPASS-3D-courses) (ветка `gh-pages`).

## Скриншоты

### Главная страница и список модулей

![Главная страница курса КОМПАС-3D](docs/screenshots/home.png)

### Просмотр урока в формате Markdown

![Страница урока курса КОМПАС-3D](docs/screenshots/lesson.png)

## Возможности

- **Каталог учебных модулей и уроков** с отображением числа уроков, примерной длительности и статуса завершения.
- **Просмотр уроков в формате Markdown (GFM)** с поддержкой таблиц, внешних ссылок и увеличения изображений в модальном окне.
- **Автоматическое сохранение прогресса** в `localStorage` (общий процент, прогресс по каждому модулю, бейдж «Завершено», кнопка «Продолжить обучение»).
- **Сброс прогресса** с подтверждением и повторным показом приветственного онбординга.
- **Онбординг при первом запуске** (можно пройти по шагам, пропустить кнопкой или клавишей `Escape`).
- **Светлая и тёмная темы** с сохранением выбора пользователя.
- **Резервные иконки модулей** через Iconify API при недоступности оригинальных иконок.
- **Обработка ошибок загрузки и навигации** с понятными сообщениями на русском языке (включая сетевые ошибки `503` и отсутствующие страницы `404`).

## Технологический стек

- **React 18** + **TypeScript 4.9** (`react-scripts` 5.0.1 / Create React App)
- **Redux** + **Redux Toolkit** + **React Router 6** (`createHashRouter`)
- **react-markdown** + **remark-gfm** для рендеринга уроков
- **SCSS Modules** + **Normalize.css** + локальные шрифты **Montserrat** и **Ubuntu**
- **Jest** + **React Testing Library** для модульных тестов
- **ESLint**, **Prettier**, **Stylelint**, **Husky**, **lint-staged**, **commitlint**

## Структура проекта

```text
├── docs/
│   └── screenshots/        # Скриншоты интерфейса приложения
├── public/                 # Статические файлы (index.html, manifest.json, иконки)
├── src/
│   ├── assets/             # Локальные шрифты (Montserrat, Ubuntu) и SVG-иконки
│   ├── components/         # Переиспользуемые UI-компоненты и модальные окна
│   ├── pages/              # Страницы: root, home, lesson, error
│   ├── scss/               # Миксины и SCSS-переменные
│   ├── services/           # Redux store, actions, reducers, middleware, hooks
│   └── utils/              # ApiService, LocalStorageManager, ThemeManager, UserProgressManager, типы
├── .env.example            # Пример переменных окружения (PORT)
├── LICENSE                 # Лицензия MIT
├── package.json            # Зависимости и npm-скрипты
└── tsconfig.json           # Конфигурация TypeScript
```

## Требования

- **Node.js** 18+ (в `.nvmrc` указана `20.18.1`; проверено на Node.js `v24.19.0`)
- **npm** 9+
- Доступ в интернет для загрузки учебных материалов (`raw.githubusercontent.com`) и резервных иконок (`api.iconify.design`)

## Установка и запуск

1. Клонируйте репозиторий и перейдите в каталог проекта:

   ```bash
   git clone https://github.com/Crown350/kompas-3d-tutorial.git
   cd kompas-3d-tutorial
   ```

2. Установите зависимости:

   ```bash
   npm ci
   ```

3. При необходимости скопируйте `.env.example` в `.env` и задайте порт dev-сервера (по умолчанию `3000`):

   ```bash
   cp .env.example .env
   ```

4. Запустите сервер разработки:

   ```bash
   npm start
   ```

   Приложение откроется в браузере по адресу `http://localhost:3000`.

## Сборка и тестирование

- **Проверка типов TypeScript:**

  ```bash
  npx tsc --noEmit
  ```

- **Запуск тестов (однократный прогон без watch-режима):**

  ```bash
  npm test -- --watchAll=false
  ```

- **Production-сборка (результат сохраняется в `build/`):**

  ```bash
  npm run build
  ```

  В `package.json` задан `"homepage": "."`, поэтому собранная статика использует относительные пути и корректно работает как локально, так и на GitHub Pages.

## Лицензия и атрибуция

- Код приложения распространяется по лицензии **[MIT](LICENSE)**:
  - оригинальный проект `COMPASS-3D-courses-WEB` — `Copyright (c) 2024 NotACat`;
  - доработки в данном репозитории — `Copyright (c) 2026 Crown350`.
- Включённые веб-шрифты `Montserrat` и `Ubuntu` распространяются их правообладателями на условиях соответствующих открытых шрифтовых лицензий.
- Учебные материалы курса не хранятся в этом репозитории и загружаются во время работы из `NotACat1/COMPASS-3D-courses`.
