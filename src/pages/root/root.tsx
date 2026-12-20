// Импортируем React
import React, { FC, useEffect, useState } from 'react';
import {
  LoaderFunction,
  Outlet,
  useLoaderData,
  useLocation,
  useNavigation,
} from 'react-router-dom';

// Импортируем Redux
import { useSelector, useDispatch } from 'services/hooks';
import { updateModules } from 'services/actions/modules';

// Импортируем компоненты
import Loader from 'components/loader/loader';
import Footer from 'components/footer/footer';
import Header from 'components/header/header';
import ThemeSwitcher from 'components/theme-switcher/theme-switcher';
import Onboarding from 'components/onboarding/onboarding';

// Импортируем константы и функции из утилитарного файла
import { Api } from './root.utils';

// Импортируем утилиты
import LocalStorageManager from 'utils/LocalStorageManager';
import { LOCAL_STORAGE } from 'utils/constants';

// Импортируем таблицу стилей
import styles from './root.module.scss';

import { IModule } from 'utils/interfaces/module';

interface ILoaderData {
  modules: IModule[];
}

// Функция-загрузчик данных для страницы урока
export const loader: LoaderFunction = async (): Promise<
  ILoaderData | Response
> => {
  try {
    const modules = await Api.getModules();
    return { modules };
  } catch (error: unknown) {
    if (error instanceof Response) {
      throw error;
    }
    throw new Response('', { status: 503 });
  }
};

const RootPage: FC = () => {
  const dispatch = useDispatch();
  const { modules } = useLoaderData() as ILoaderData;
  const navigation = useNavigation();
  const location = useLocation();

  const allModules = useSelector(state => state.modulesData.modules);

  // Проверяем был ли показан онбординг
  const [showOnboarding, setShowOnboarding] = useState(
    () => !LocalStorageManager.getItem(LOCAL_STORAGE.onboarding),
  );

  // Обновление модулей в хранилище при загрузке данных
  useEffect(() => {
    dispatch(updateModules(modules));
  }, [dispatch, modules]);

  return (
    <div
      className={`${styles.container} ${location.pathname !== '/' ? styles.container_lesson : ''}`}
    >
      {/* Онбординг — показывается только при первом посещении */}
      {showOnboarding && (
        <Onboarding onComplete={() => setShowOnboarding(false)} />
      )}
      {/* Верхняя часть страницы: хедер */}
      <Header />
      {/* Основное содержимое страницы */}
      <main className={styles.content}>
        {/* Маршрутизация внутреннего контента через Outlet */}
        {(navigation.state === 'loading' || allModules.length === 0) && (
          <Loader />
        )}
        {navigation.state !== 'loading' && allModules.length > 0 && <Outlet />}
        <ThemeSwitcher />
      </main>
      {/* Нижняя часть страницы: футер */}
      {location.pathname === '/' && <Footer />}
    </div>
  );
};

export default RootPage;
