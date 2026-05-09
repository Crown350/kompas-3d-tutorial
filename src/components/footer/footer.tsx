// Импортируем React
import React, { FC } from 'react';

// Импортируем данные из утилитарного файла
import { appInfo } from './footer.utils';

// Импортируем таблицу стилей
import styles from './footer.module.scss';

// Компонент Footer отображает информацию о дисциплине.
const Footer: FC = () => {
  return (
    <footer className={styles.container}>
      {/* Блок с названием дисциплины */}
      <div className={styles.container__discipline}>
        <p className={styles.discipline__title}>
          Мультимедийный программный комплекс
        </p>
        <p className={styles.discipline__name}>
          Дисциплина «{appInfo.discipline}» &mdash; {appInfo.year}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
