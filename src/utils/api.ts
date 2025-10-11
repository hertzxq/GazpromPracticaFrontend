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
  password?: string; 
}

export interface EmployeeWithUser extends Employee {
  user: User;
}

export interface SizItem {
  id?: number | string;
  name: string;
  category?: string;
  sku: string;
  quantity: number;
  minQuantity?: number;
  expiryDate?: string;
  status: 'good' | 'warning' | 'critical' | 'unknown';
  supplier?: string;
  price?: number;
}

export interface CreateSizDto {
  name: string;
  sku: string;
  quantity: number;
  status: 'good' | 'warning' | 'critical' | 'unknown';
  supplier?: string;
  price?: number;
  category?: string;
  minQuantity?: number;
  expiryDate?: string;
}

export interface IssuanceData {
  user_id: number;
  siz_id: number;
  quantity: number;
  status: boolean;
}

export interface IssuanceRecord {
  id: number;
  employee_id: number;
  user_id?: number;
  siz_id: number;
  quantity: number;
  status: boolean;
  employeeName?: string;
  sizName?: string;
  sizSku?: string;
  date?: string;
  issuedBy?: string;
}

interface BackendCatalog {
  id?: number | string;
  siz: string;
  article: string;
  quantity: number;
  supplier: string;
  price: number;
  status: boolean;
}

function mapBackendToSizItem(row: BackendCatalog): SizItem {
  return {
    id: row.id,
    name: row.siz,
    sku: row.article,
    quantity: row.quantity,
    supplier: row.supplier,
    price: row.price,
    status: row.status ? 'good' : 'critical'
  };
}

function mapCreateToBackend(data: CreateSizDto): BackendCatalog {
  return {
    siz: data.name,
    article: data.sku,
    quantity: data.quantity,
    supplier: data.supplier || '',
    price: Number(data.price || 0),
    status: data.status === 'good'
  } as BackendCatalog;
}

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      return payload.exp < currentTime;
    } catch {
      return true;
    }
  }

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

    if (requireAuth) {
      const token = this.getToken();
      console.log('API request requireAuth - токен:', token ? 'найден' : 'отсутствует', 'для URL:', url);
      if (token) {
        const isExpired = this.isTokenExpired(token);
        console.log('Токен истек:', isExpired);
        if (isExpired) {
          try {
            const newTokenResponse = await this.refreshToken(token);
            tokenStorage.setToken(newTokenResponse.access_token);
            headers.Authorization = `Bearer ${newTokenResponse.access_token}`;
            console.log('Токен обновлен');
          } catch {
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
        if (response.status === 401 && requireAuth) {
          console.log('Получен 401 - удаляем токен');
          tokenStorage.removeToken();
          throw new Error('Сессия истекла. Пожалуйста, войдите в систему заново.');
        }
        
        let errorMessage = `Ошибка запроса (${response.status})`;
        try {
          const errorBody = await response.json();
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
    }, false);
  }

  async getCurrentUser(): Promise<{ id: number; email: string; username: string }> {
    const fromToken = tokenStorage.getUserFromToken();
    if (fromToken) return fromToken;
    throw new Error('Требуется авторизация');
  }

  async logout(): Promise<void> {
    tokenStorage.removeToken();
    return Promise.resolve();
  }

  async addEmployeeData(data: EmployeeData): Promise<{ message: string }> {
    return this.request<{ message: string }>('/employees/add_employee_data', {
      method: 'POST',
      body: JSON.stringify(data),
    }, true);
  }

  async getEmployees(): Promise<Employee[]> {
    return this.request<Employee[]>('/employees/get_employees', {
      method: 'GET',
    }, true);
  }

  async getUserById(userId: number): Promise<User> {
    return this.request<User>(`/employees/${userId}`, {
      method: 'GET',
    }, true);
  }

  async getCurrentIssuanceUser(userId: number): Promise<User> {
    const normalize = (raw: any): User => {
      if (Array.isArray(raw)) {
        raw = raw[0] ?? {};
      }
      const fromNested = raw?.user || raw?.data || raw;
      const username = fromNested?.username
        ?? fromNested?.name
        ?? fromNested?.user_name
        ?? fromNested?.login
        ?? fromNested?.nickname
        ?? null;
      return {
        id: Number(fromNested?.id ?? raw?.id ?? userId),
        username: username ? String(username) : `user_${userId}`,
        email: String(fromNested?.email ?? raw?.email ?? 'email@unknown.com'),
        phone: typeof fromNested?.phone === 'string' ? fromNested.phone : undefined
      };
    };

    try {
      const res = await this.request<any>(`/issuance/get_current_issuance_user`, {
        method: 'POST',
        body: JSON.stringify({ user_id: userId })
      }, true);
      return normalize(res);
    } catch (_) { }

    try {
      const res = await this.request<any>(`/issuance/get_current_issuance_user`, {
        method: 'POST',
        body: JSON.stringify({ id: userId })
      }, true);
      return normalize(res);
    } catch (_) { }

    try {
      const res = await this.request<any>(`/issuance/get_current_issuance_user/${userId}`, {
        method: 'GET'
      }, true);
      return normalize(res);
    } catch (_) { }

    try {
      const res = await this.request<any>(`/issuance/get_current_issuance_user?user_id=${userId}`, {
        method: 'GET'
      }, true);
      return normalize(res);
    } catch (finalErr) {
      console.warn('getCurrentIssuanceUser: fallback used for userId', userId, finalErr);
      return normalize({});
    }
  }

  async getUsers(): Promise<User[]> {
    const normalizeMany = (raw: any): User[] => {
      const arr = Array.isArray(raw) ? raw : Array.isArray(raw?.data) ? raw.data : [];
      return arr.map((u: any) => ({
        id: Number(u?.id ?? 0),
        username: String(u?.username ?? u?.name ?? u?.login ?? ''),
        email: String(u?.email ?? ''),
        phone: typeof u?.phone === 'string' ? u.phone : undefined
      }));
    };

    const candidates = [
      { url: '/users', method: 'GET' },
      { url: '/auth/users', method: 'GET' },
      { url: '/users/get_users', method: 'GET' },
      { url: '/auth/get_users', method: 'GET' }
    ];

    for (const c of candidates) {
      try {
        const res = await this.request<any>(c.url, { method: c.method as any }, true);
        const list = normalizeMany(res);
        if (list.length >= 0) return list;
      } catch { }
    }
    return [];
  }

  async createSiz(data: CreateSizDto): Promise<SizItem> {
    const payload = mapCreateToBackend(data);
    const created = await this.request<BackendCatalog>('/catalog/add_catalog_data', {
      method: 'POST',
      body: JSON.stringify(payload),
    }, true);
    return mapBackendToSizItem(created);
  }

  async getSizList(): Promise<SizItem[]> {
    const list = await this.request<BackendCatalog[]>('/catalog/get_catalog_data', {
      method: 'GET',
    }, true);
    return (Array.isArray(list) ? list : []).map(mapBackendToSizItem);
  }

  async deleteSiz(catalogId: number | string): Promise<{ message?: string }> {
    return this.request<{ message?: string }>(`/catalog/delete_catalog_data/${catalogId}`, {
      method: 'DELETE',
    }, true);
  }

  async updateSiz(catalogId: number | string, data: CreateSizDto): Promise<SizItem> {
    const payload = mapCreateToBackend(data);
    const updated = await this.request<BackendCatalog>(`/catalog/update_catalog_data/${catalogId}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }, true);
    return mapBackendToSizItem(updated);
  }

  async createIssuance(data: IssuanceData): Promise<{ message: string }> {
    console.log('API: Отправляем данные выдачи:', data);
    console.log('API: JSON строка:', JSON.stringify(data));
    
    return this.request<{ message: string }>('/issuance/add_issuance', {
      method: 'POST',
      body: JSON.stringify(data),
    }, true);
  }

  async getIssuanceHistory(): Promise<IssuanceRecord[]> {
    return this.request<IssuanceRecord[]>('/issuance/get_issuance', {
      method: 'GET',
    }, true);
  }

  async getIssuanceReport(): Promise<any[]> {
    return this.request<any[]>('/report/get_issuance_report', {
      method: 'GET',
    }, true);
  }

  async getUsersReport(): Promise<any[]> {
    return this.request<any[]>('/report/get_users_report', {
      method: 'GET',
    }, true);
  }

  async getCatalogReport(): Promise<any[]> {
    return this.request<any[]>('/report/get_catalog_report', {
      method: 'GET',
    }, true);
  }

  async getDashboardCatalogData(): Promise<number> {
    try {
      const response = await this.request<any>('/dashboard/get_catalog_data', {
        method: 'GET',
      }, true);
      console.log('Dashboard catalog data response:', response);
      
      if (typeof response === 'number') {
        return response;
      }
      if (response?.id !== undefined) {
        return response.id;
      }
      if (response?.count !== undefined) {
        return response.count;
      }
      if (response?.total !== undefined) {
        return response.total;
      }
      if (response?.data !== undefined) {
        return response.data;
      }
      if (Array.isArray(response)) {
        return response.length;
      }
      
      console.warn('Неожиданная структура ответа для catalog data:', response);
      return 0;
    } catch (error) {
      console.error('Ошибка получения catalog data:', error);
      throw error;
    }
  }

  async getDashboardCatalogStatusData(): Promise<number> {
    try {
      const response = await this.request<any>('/dashboard/get_catalog_data_status', {
        method: 'GET',
      }, true);
      console.log('Dashboard catalog status data response:', response);
      
      if (typeof response === 'number') {
        return response;
      }
      if (response?.id !== undefined) {
        return response.id;
      }
      if (response?.count !== undefined) {
        return response.count;
      }
      if (response?.total !== undefined) {
        return response.total;
      }
      if (response?.data !== undefined) {
        return response.data;
      }
      if (Array.isArray(response)) {
        return response.length;
      }
      
      console.warn('Неожиданная структура ответа для catalog status data:', response);
      return 0;
    } catch (error) {
      console.error('Ошибка получения catalog status data:', error);
      throw error;
    }
  }

  async getDashboardUsersData(): Promise<number> {
    try {
      const response = await this.request<any>('/dashboard/get_users_data', {
        method: 'GET',
      }, true);
      console.log('Dashboard users data response:', response);
      
      if (typeof response === 'number') {
        return response;
      }
      if (response?.id !== undefined) {
        return response.id;
      }
      if (response?.count !== undefined) {
        return response.count;
      }
      if (response?.total !== undefined) {
        return response.total;
      }
      if (response?.data !== undefined) {
        return response.data;
      }
      if (Array.isArray(response)) {
        return response.length;
      }
      
      console.warn('Неожиданная структура ответа для users data:', response);
      return 0;
    } catch (error) {
      console.error('Ошибка получения users data:', error);
      throw error;
    }
  }

  async getDashboardIssuanceData(): Promise<number> {
    try {
      const response = await this.request<any>('/dashboard/get_issuance_data', {
        method: 'GET',
      }, true);
      console.log('Dashboard issuance data response:', response);
      
      if (typeof response === 'number') {
        return response;
      }
      if (response?.id !== undefined) {
        return response.id;
      }
      if (response?.count !== undefined) {
        return response.count;
      }
      if (response?.total !== undefined) {
        return response.total;
      }
      if (response?.data !== undefined) {
        return response.data;
      }
      if (Array.isArray(response)) {
        return response.length;
      }
      
      console.warn('Неожиданная структура ответа для issuance data:', response);
      return 0;
    } catch (error) {
      console.error('Ошибка получения issuance data:', error);
      throw error;
    }
  }
}

export const apiClient = new ApiClient(API_BASE_URL);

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
    
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      const isExpired = payload.exp < currentTime;
      console.log('Токен истек:', isExpired, 'exp:', payload.exp, 'current:', currentTime);
      return !isExpired;
    } catch (error) {
      console.error('Ошибка проверки токена:', error);
      tokenStorage.removeToken();
      return false;
    }
  },

  getUserFromToken: (): { id: number; email: string; username: string } | null => {
    const token = tokenStorage.getToken();
    if (!token) return null;
    
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      console.log('JWT payload:', payload);
      
      const currentTime = Date.now() / 1000;
      const exp = payload.exp ?? payload.expire;
      if (exp && exp < currentTime) {
        console.log('Токен истек');
        tokenStorage.removeToken();
        return null;
      }
      
      const rawId = payload.user_id ?? payload.id ?? payload.sub;
      const numericId = Number(rawId);
      const id = Number.isFinite(numericId) ? numericId : 0;

      return {
        id,
        email: payload.email || 'user@example.com',
        username: payload.username || payload.name || String(payload.sub) || 'Пользователь'
      };
    } catch (error) {
      console.error('Ошибка парсинга токена:', error);
      return null;
    }
  },

  getEmployeeIdFromToken: (): number | null => {
    const token = tokenStorage.getToken();
    if (!token) return null;
    
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      console.log('JWT payload для employee_id:', payload);
      
      const currentTime = Date.now() / 1000;
      const exp = payload.exp ?? payload.expire;
      if (exp && exp < currentTime) {
        console.log('Токен истек');
        tokenStorage.removeToken();
        return null;
      }
      
      const employeeId = payload.employee_id ?? payload.employeeId ?? payload.emp_id;
      if (employeeId && Number.isFinite(Number(employeeId))) {
        return Number(employeeId);
      }
      
      const userId = payload.user_id ?? payload.id ?? payload.sub;
      if (userId && Number.isFinite(Number(userId))) {
        console.log('employee_id не найден, используем user_id (id из таблицы employees):', userId);
        return Number(userId);
      }
      
      return null;
    } catch (error) {
      console.error('Ошибка парсинга токена для employee_id:', error);
      return null;
    }
  },

  getUsernameFromToken: (): string | null => {
    const token = tokenStorage.getToken();
    if (!token) return null;
    
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      console.log('JWT payload для username:', payload);
      
      const currentTime = Date.now() / 1000;
      const exp = payload.exp ?? payload.expire;
      if (exp && exp < currentTime) {
        console.log('Токен истек');
        tokenStorage.removeToken();
        return null;
      }
      
      const username = payload.username ?? payload.name ?? payload.user_name;
      if (username && typeof username === 'string') {
        return username;
      }
      
      return null;
    } catch (error) {
      console.error('Ошибка парсинга токена для username:', error);
      return null;
    }
  }
};
