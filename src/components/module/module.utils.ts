// Базовый URL иконок через Iconify API (бесплатный CDN)
const ICONIFY_BASE = 'https://api.iconify.design';

// Маппинг ID модуля → иконка Iconify по смыслу темы
const MODULE_ICON_MAP: Record<string, string> = {
  // «Как все устроено» — введение, книга
  'd52512a1-9018-4c3b-8398-8de1d9e5b523': `${ICONIFY_BASE}/mdi/book-open-page-variant.svg?color=%234a90d9&width=180`,
  // «Установка и первый запуск» — загрузка/установка
  '138e8ae3-381e-43d7-a59f-c76a13821567': `${ICONIFY_BASE}/mdi/monitor-arrow-down.svg?color=%2334a853&width=180`,
  // «Изучение эскизов» — карандаш / черчение
  '8c908ec4-99ec-47f5-a50c-8fcb304a4257': `${ICONIFY_BASE}/mdi/pencil-ruler.svg?color=%23f5a623&width=180`,
  // «Контрольное мероприятие» (эскизы) — проверочный лист
  'efe954de-709e-4555-87cb-2296b9c81785': `${ICONIFY_BASE}/mdi/clipboard-check-outline.svg?color=%23e06c75&width=180`,
  // «Изучение деталей» — 3D-куб/деталь
  '53c430a8-ba59-4aa8-8685-4a7d96e52879': `${ICONIFY_BASE}/mdi/cube-outline.svg?color=%234a90d9&width=180`,
  // «Контрольное мероприятие» (детали) — проверочный лист
  '23a10905-e93c-4119-86dd-80ae524f397c': `${ICONIFY_BASE}/mdi/clipboard-check-outline.svg?color=%23e06c75&width=180`,
  // «Изучение деталей. Продолжение» — сложный куб
  '20beca9c-d355-4795-a6b2-f2b08032499c': `${ICONIFY_BASE}/mdi/cube-scan.svg?color=%234a90d9&width=180`,
  // «Контрольное мероприятие» (продолжение) — проверочный лист
  '3edc9e14-9478-4b35-99df-e9bdff3105c4': `${ICONIFY_BASE}/mdi/clipboard-check-outline.svg?color=%23e06c75&width=180`,
  // «Создание сборок» — пазл / механизм
  '15d179e7-ab0b-4033-a88e-37c0bcbea5f7': `${ICONIFY_BASE}/mdi/puzzle-outline.svg?color=%239b59b6&width=180`,
  // «Контрольное мероприятие» (сборки) — проверочный лист
  '0880c01b-7864-48e5-a8a2-0aefaca08837': `${ICONIFY_BASE}/mdi/clipboard-check-outline.svg?color=%23e06c75&width=180`,
};

// Получить URL иконки по ID модуля (с универсальным fallback)
const getModuleIconUrl = (moduleId: string): string => {
  return MODULE_ICON_MAP[moduleId] ?? `${ICONIFY_BASE}/mdi/school-outline.svg?color=%234a90d9&width=180`;
};

const getLessonWord = (number: number) => {
  const lastTwoDigits = number % 100;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
    return 'уроков';
  }

  const lastDigit = number % 10;

  if (lastDigit === 1) {
    return 'урок';
  }

  if (lastDigit >= 2 && lastDigit <= 4) {
    return 'урока';
  }

  return 'уроков';
};

export { getLessonWord, getModuleIconUrl };

