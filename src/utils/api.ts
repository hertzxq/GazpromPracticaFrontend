const API_BASE_URL = 'http://127.0.0.1:8000';

export interface LoginData {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  phone?: string;
  password: string;
  confirmPassword: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user?: {
    id: number;
    email: string;
    username: string;
  };
}

export interface ApiError {
  detail: string;
  message?: string;
}

export interface EmployeeData {
  user_id: number;
  job_title?: string;
  department?: string;
  siz?: string;
  status?: boolean;
}

export interface Employee {
  id: number;
  user_id: number;
  job_title: string;
  department: string;
  siz: string;
  status: boolean;
}

export interface User {
  id: number;
  username: string;
  email: string;
  phone?: string;
  password?: string; // Optional since we don't always need/want this
}

export interface EmployeeWithUser extends Employee {
  user: User;
}

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  // Проверяем, истек ли токен
  private isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      return payload.exp < currentTime;
    } catch {
      return true;
    }
  }

  // Получаем токен из localStorage
  private getToken(): string | null {
    return tokenStorage.getToken();
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
    requireAuth: boolean = false
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    // Добавляем JWT токен если требуется авторизация
    if (requireAuth) {
      const token = this.getToken();
      console.log('API request requireAuth - токен:', token ? 'найден' : 'отсутствует', 'для URL:', url);
      if (token) {
        // Проверяем, не истек ли токен
        const isExpired = this.isTokenExpired(token);
        console.log('Токен истек:', isExpired);
        if (isExpired) {
          // Пытаемся обновить токен
          try {
            const newTokenResponse = await this.refreshToken(token);
            tokenStorage.setToken(newTokenResponse.access_token);
            headers.Authorization = `Bearer ${newTokenResponse.access_token}`;
            console.log('Токен обновлен');
          } catch {
            // Если не удалось обновить токен, удаляем его
            console.log('Ошибка обновления токена');
            tokenStorage.removeToken();
            throw new Error('Сессия истекла. Пожалуйста, войдите в систему заново.');
          }
        } else {
          headers.Authorization = `Bearer ${token}`;
          console.log('Используем текущий токен');
        }
      } else {
        console.log('Ошибка: токен отсутствует');
        throw new Error('Требуется авторизация');
      }
    }
    
    const config: RequestInit = {
      headers,
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        console.log('Ошибка ответа API:', response.status, response.statusText, 'для URL:', url);
        // Если получили 401, возможно токен истек
        if (response.status === 401 && requireAuth) {
          console.log('Получен 401 - удаляем токен');
          tokenStorage.removeToken();
          throw new Error('Сессия истекла. Пожалуйста, войдите в систему заново.');
        }
        
        let errorMessage = `Ошибка запроса (${response.status})`;
        try {
          const errorBody = await response.json();
          // FastAPI обычно возвращает detail как строку или массив объектов
          if (typeof errorBody === 'string') {
            errorMessage = errorBody;
          } else if (errorBody?.detail) {
            if (typeof errorBody.detail === 'string') {
              errorMessage = errorBody.detail;
            } else if (Array.isArray(errorBody.detail)) {
              errorMessage = errorBody.detail
                .map((d: any) => {
                  const path = Array.isArray(d?.loc) ? d.loc.join('.') : '';
                  const msg = d?.msg || JSON.stringify(d);
                  return path ? `${path}: ${msg}` : msg;
                })
                .join('; ');
            } else if (typeof errorBody.detail === 'object') {
              errorMessage = JSON.stringify(errorBody.detail);
            }
          } else if (errorBody?.message) {
            errorMessage = errorBody.message;
          } else {
            errorMessage = JSON.stringify(errorBody);
          }
        } catch {
          // тело не JSON
          try {
            const text = await response.text();
            if (text) errorMessage = text;
          } catch {/* ignore */}
        }

        throw new Error(errorMessage || 'Произошла ошибка');
      }

      return await response.json();
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Ошибка сети');
    }
  }

  async login(data: LoginData): Promise<AuthResponse> {
    return this.request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        username: data.username,
        password: data.password,
      }),
    });
  }

  async register(data: RegisterData): Promise<AuthResponse> {
    // Очищаем номер телефона от форматирования
    const cleanPhone = data.phone?.replace(/\D/g, '') || '+79991234567';
    
    return this.request<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        username: data.username,
        email: data.email,
        phone: cleanPhone,
        password: data.password,
      }),
    });
  }

  async refreshToken(token: string): Promise<AuthResponse> {
    return this.request<AuthResponse>('/auth/refresh', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }, false); // Не требуем авторизацию для refresh
  }

  // Метод для получения информации о текущем пользователе из JWT
  async getCurrentUser(): Promise<{ id: number; email: string; username: string }> {
    return this.request<{ id: number; email: string; username: string }>('/auth/get_current_user', {
      method: 'GET',
    }, true); // Требуем авторизацию
  }

  // Метод для выхода из системы (локальный, без запрос на сервер)
  async logout(): Promise<void> {
    tokenStorage.removeToken();
    return Promise.resolve();
  }

  // Метод для добавления данных сотрудника
  async addEmployeeData(data: EmployeeData): Promise<{ message: string }> {
    return this.request<{ message: string }>('/employees/add_employee_data', {
      method: 'POST',
      body: JSON.stringify(data),
    }, true); // Требуем авторизацию
  }

  // Метод для получения списка сотрудников
  async getEmployees(): Promise<Employee[]> {
    return this.request<Employee[]>('/employees/get_employees', {
      method: 'GET',
    }, true); // Требуем авторизацию
  }

  // Метод для получения данных пользователя по ID
  async getUserById(userId: number): Promise<User> {
    return this.request<User>(`/employees/${userId}`, {
      method: 'GET',
    }, true); // Требуем авторизацию
  }
}

export const apiClient = new ApiClient(API_BASE_URL);

// Утилиты для работы с токенами
export const tokenStorage = {
  setToken: (token: string) => {
    localStorage.setItem('access_token', token);
  },
  
  getToken: (): string | null => {
    return localStorage.getItem('access_token');
  },
  
  removeToken: () => {
    localStorage.removeItem('access_token');
  },
  
  isAuthenticated: (): boolean => {
    const token = tokenStorage.getToken();
    console.log('Проверка токена:', token ? 'найден' : 'не найден');
    
    if (!token) return false;
    
    // Проверяем, не истек ли токен
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      const isExpired = payload.exp < currentTime;
      console.log('Токен истек:', isExpired, 'exp:', payload.exp, 'current:', currentTime);
      return !isExpired;
    } catch (error) {
      console.error('Ошибка проверки токена:', error);
      // Если токен поврежден, удаляем его
      tokenStorage.removeToken();
      return false;
    }
  },

  // Получаем информацию о пользователе из токена
  getUserFromToken: (): { id: number; email: string; username: string } | null => {
    const token = tokenStorage.getToken();
    if (!token) return null;
    
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      console.log('JWT payload:', payload);
      
      // Проверяем, не истек ли токен
      const currentTime = Date.now() / 1000;
      if (payload.exp && payload.exp < currentTime) {
        console.log('Токен истек');
        tokenStorage.removeToken();
        return null;
      }
      
      return {
        id: payload.user_id || payload.sub || payload.id || 1,
        email: payload.email || 'user@example.com',
        username: payload.username || payload.name || payload.sub || 'Пользователь'
      };
    } catch (error) {
      console.error('Ошибка парсинга токена:', error);
      return null;
    }
  }
};
