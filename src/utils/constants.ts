// Базовая информация о проекте
const APP_INFO = {
  discipline: 'Компьютерная графика',
  year: new Date().getFullYear(),
};

// Объект с различными темами
const THEMES = {
  light: 'light', // Светлая тема
  dark: 'dark', // Темная тема
};

// Объект для работы с локальным хранилищем
const LOCAL_STORAGE = {
  theme: 'theme', // Ключ для сохранения темы в локальном хранилище
  userProgress: 'userProgress',
  onboarding: 'onboardingShown', // Ключ для сохранения факта показа онбординга
};

// Класс для темной темы (используется в CSS)
const CLASS_DARK_THEME = 'dark';

const BASE_URL = 'https://raw.githubusercontent.com/NotACat1/COMPASS-3D-courses/gh-pages';

// Экспорт объектов и переменных для использования в других частях приложения
export { APP_INFO, THEMES, LOCAL_STORAGE, CLASS_DARK_THEME, BASE_URL };
