// Импортируем React
import React, { FC, useMemo } from 'react';
import { Link } from 'react-router-dom';

// Импортируем Redux
import { useDispatch, useSelector } from 'services/hooks';
import { resetProgress } from 'services/actions/user';

// Импортируем компоненты
import Module from 'components/module/module';
import SvgProgress from 'components/svg-progress/svg-progress';

// Импортируем константы и функции из утилитарного файла
import { calculateProgress } from './home.utils';

// Импортируем таблицу стилей
import styles from './home.module.scss';

// Компонент главной страницы
const HomePage: FC = () => {
  const dispatch = useDispatch();
  const allModules = useSelector(state => state.modulesData.modules);
  const userProgress = useSelector(state => state.userData.progress);

  const memoizedProgress = useMemo(
    () => calculateProgress(allModules, userProgress),
    [allModules, userProgress],
  );

  // Первый незавершённый урок для кнопки «Продолжить»
  const continueLink = useMemo(() => {
    for (const mod of allModules) {
      for (const lesson of mod.lessons) {
        if (!userProgress[mod.id]?.includes(lesson.id)) {
          return `/lesson/${mod.id}/${lesson.id}`;
        }
      }
    }
    return null;
  }, [allModules, userProgress]);

  // Статистика курса
  const totalLessons = useMemo(
    () => allModules.reduce((acc, m) => acc + m.lessons.length, 0),
    [allModules],
  );

  const handleResetProgress = () => {
    const isConfirmed = window.confirm(
      'Сбросить весь прогресс и снова показать приветствие?',
    );

    if (!isConfirmed) {
      return;
    }

    dispatch(resetProgress());
    window.location.reload();
  };

  return (
    <>
      {/* ─── HERO-БАННЕР ─── */}
      <div className={styles.hero}>
        <div className={styles.hero__content}>
          <p className={styles.hero__label}>Мультимедийный программный комплекс</p>
          <h1 className={styles.hero__title}>Компьютерная графика</h1>
          <p className={styles.hero__description}>
            Интерактивный курс по 3D-моделированию и инженерной графике
            в системе КОМПАС-3D. Учитесь в удобном темпе — прогресс сохраняется автоматически.
          </p>

          {/* Статистика */}
          <div className={styles.hero__stats}>
            <div className={styles.stat}>
              <span className={styles.stat__value}>{allModules.length}</span>
              <span className={styles.stat__label}>модулей</span>
            </div>
            <div className={styles.stat__divider} />
            <div className={styles.stat}>
              <span className={styles.stat__value}>{totalLessons}</span>
              <span className={styles.stat__label}>уроков</span>
            </div>
            <div className={styles.stat__divider} />
            <div className={styles.stat}>
              <span className={styles.stat__value}>{memoizedProgress}%</span>
              <span className={styles.stat__label}>пройдено</span>
            </div>
          </div>

          {/* Кнопка старт/продолжить */}
          {continueLink && (
            <Link className={styles.hero__button} to={continueLink}>
              {memoizedProgress > 0 ? '▶ Продолжить обучение' : '▶ Начать обучение'}
            </Link>
          )}

          <button
            type="button"
            className={styles.hero__resetButton}
            onClick={handleResetProgress}
          >
            Сбросить прогресс
          </button>
        </div>

        {/* Круговой прогресс */}
        <div className={styles.hero__progress}>
          <SvgProgress
            extraClass={styles.hero__ring}
            extraTrackClass={styles.hero__ring_track}
            extraBarClass={styles.hero__ring_bar}
            progress={memoizedProgress}
          />
          <span className={styles.hero__percent}>{memoizedProgress}%</span>
        </div>
      </div>

      {/* ─── СПИСОК МОДУЛЕЙ ─── */}
      <section className={styles.content} id="modules">
        <h2 className={styles.content__title}>Учебные модули</h2>
        <ul className={styles.content__list}>
          {allModules.map(moduleData => (
            <Module key={moduleData.id} data={moduleData} />
          ))}
        </ul>
      </section>
    </>
  );
};

export default HomePage;


