import { BASE_URL } from 'utils/constants';
import { IModule } from 'utils/interfaces/module';

// Класс для работы с API
class ApiService {
  private _baseUrl: string;

  constructor(url: string = BASE_URL) {
    this._baseUrl = url;
  }

  // Обработка ответа от сервера
  private _checkResponseStatus(response: Response): void {
    if (!response.ok) {
      throw new Response('', { status: response.status });
    }
  }

  private _toResponseError(error: unknown): Response {
    if (error instanceof Response) {
      return error;
    }

    const status =
      typeof error === 'object' &&
      error !== null &&
      'status' in error &&
      typeof (error as { status?: unknown }).status === 'number' &&
      (error as { status: number }).status >= 200 &&
      (error as { status: number }).status <= 599
        ? (error as { status: number }).status
        : 503;

    return new Response('', { status });
  }

  // Получение данных по модулям
  async getModules(): Promise<IModule[]> {
    try {
      const response = await fetch(`${this._baseUrl}/index.json`);
      this._checkResponseStatus(response);
      const modulesData: IModule[] = await response.json();
      return modulesData;
    } catch (error: unknown) {
      // Обработка ошибки при получении данных по модулям
      throw this._toResponseError(error);
    }
  }

  // Получение данных по уроку в рамках модуля
  async getLesson(module: string, lesson: string): Promise<string> {
    try {
      const response = await fetch(
        `${this._baseUrl}/${encodeURIComponent(module)}/${encodeURIComponent(lesson)}`,
      );
      this._checkResponseStatus(response);
      const lessonData = await response.text();
      return lessonData;
    } catch (error: unknown) {
      // Обработка ошибки при получении данных по уроку
      throw this._toResponseError(error);
    }
  }
}

// Создание экземпляра ApiService с базовым URL
export default new ApiService();
