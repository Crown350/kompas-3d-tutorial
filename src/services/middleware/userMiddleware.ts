import { Middleware } from 'redux';

import {
  RESET_PROGRESS,
  UPDATE_PROGRESS,
  UPDATE_THEME,
} from 'services/types/user';

import { RootState } from 'services/index';
import { TUserActions } from 'services/actions/user';

import UserProgressManager from 'utils/UserProgressManager';
import ThemeManager from 'utils/ThemeManager';
import LocalStorageManager from 'utils/LocalStorageManager';
import { LOCAL_STORAGE } from 'utils/constants';

export function userMiddleware(): Middleware<RootState> {
  return () => next => action => {
    const typedAction = action as Partial<TUserActions>;

    // Обработка действия обновления прогресса
    if (typedAction.type === UPDATE_PROGRESS && typedAction.payload) {
      // Вызываем метод updateProgress из UserProgressManager с передачей данных о модуле и уроке
      UserProgressManager.updateProgress(
        typedAction.payload.module,
        typedAction.payload.lesson,
      );
    }

    // Обработка действия обновления темы
    if (typedAction.type === UPDATE_THEME) {
      // Вызываем метод toggleTheme из ThemeManager для переключения темы
      ThemeManager.toggleTheme();
    }

    // Полный сброс прогресса и повторный показ онбординга
    if (typedAction.type === RESET_PROGRESS) {
      UserProgressManager.resetProgress();
      LocalStorageManager.removeItem(LOCAL_STORAGE.onboarding);
    }

    return next(action);
  };
}
