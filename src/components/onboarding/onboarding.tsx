// Импортируем React
import React, { FC, useState } from 'react';

// Импортируем константы
import { LOCAL_STORAGE } from 'utils/constants';
import LocalStorageManager from 'utils/LocalStorageManager';

// Импортируем таблицу стилей
import styles from './onboarding.module.scss';

const STEPS = [
  {
    icon: '🎓',
    title: 'Добро пожаловать!',
    subtitle: 'Мультимедийный программный комплекс',
    description:
      'Это интерактивный учебный курс по дисциплине «Компьютерная графика». Здесь вы освоите 3D-моделирование и инженерную графику в системе КОМПАС-3D.',
    features: null,
  },
  {
    icon: '📚',
    title: 'Чему вы научитесь',
    subtitle: 'Программа курса',
    description: null,
    features: [
      { emoji: '✏️', text: 'Создавать эскизы и работать с геометрией' },
      { emoji: '🧱', text: 'Моделировать 3D-детали любой сложности' },
      { emoji: '🔩', text: 'Собирать сборки из нескольких деталей' },
      { emoji: '📐', text: 'Оформлять конструкторскую документацию' },
    ],
  },
  {
    icon: '🚀',
    title: 'Готовы начать?',
    subtitle: 'Ваш прогресс сохраняется автоматически',
    description:
      'Изучайте модули в любом удобном темпе. Система запомнит, на чём вы остановились, и вы сможете продолжить в любой момент.',
    features: null,
  },
];

const Onboarding: FC = () => {
  const [step, setStep] = useState(0);
  const isLast = step === STEPS.length - 1;

  const handleNext = () => {
    if (isLast) {
      LocalStorageManager.setItem(LOCAL_STORAGE.onboarding, true);
      // Перезагружаем страницу чтобы убрать онбординг
      window.location.reload();
    } else {
      setStep(s => s + 1);
    }
  };

  const handleSkip = () => {
    LocalStorageManager.setItem(LOCAL_STORAGE.onboarding, true);
    window.location.reload();
  };

  const current = STEPS[step];

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        {/* Кнопка пропуска */}
        <button className={styles.skip} onClick={handleSkip}>
          Пропустить
        </button>

        {/* Иконка шага */}
        <div className={styles.icon}>{current.icon}</div>

        {/* Заголовок */}
        <p className={styles.subtitle}>{current.subtitle}</p>
        <h2 className={styles.title}>{current.title}</h2>

        {/* Описание или список фич */}
        {current.description && (
          <p className={styles.description}>{current.description}</p>
        )}
        {current.features && (
          <ul className={styles.features}>
            {current.features.map(({ emoji, text }) => (
              <li key={text} className={styles.feature}>
                <span className={styles.feature__emoji}>{emoji}</span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Индикаторы шагов */}
        <div className={styles.dots}>
          {STEPS.map((_, i) => (
            <span
              key={i}
              className={`${styles.dot} ${i === step ? styles.dot_active : ''}`}
            />
          ))}
        </div>

        {/* Кнопка действия */}
        <button className={styles.button} onClick={handleNext}>
          {isLast ? 'Начать обучение →' : 'Далее →'}
        </button>
      </div>
    </div>
  );
};

export default Onboarding;

