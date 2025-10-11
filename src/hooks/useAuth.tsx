import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { apiClient, tokenStorage, LoginData, RegisterData } from '../utils/api';

interface User {
  id: number;
  email: string;
  username: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (data: LoginData) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  error: string | null;
  setError: (error: string | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth должен использоваться внутри AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isAuthenticated = !!user;

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        console.log('Инициализация аутентификации...');
        const isAuth = tokenStorage.isAuthenticated();
        console.log('Токен аутентифицирован:', isAuth);
        
        if (isAuth) {
          const userFromToken = tokenStorage.getUserFromToken();
          console.log('Данные из токена:', userFromToken);
          
          if (userFromToken) {
            console.log('Устанавливаем пользователя из токена');
            setUser(userFromToken);
            setIsLoading(false);
            
            try {
              console.log('Фоновый запрос к API для обновления данных пользователя...');
              const userData = await apiClient.getCurrentUser();
              console.log('Обновленные данные от API:', userData);
              setUser(userData);
            } catch (apiError) {
              console.log('Фоновый API запрос не удался, оставляем данные из токена');
            }
            return;
          }
          
          try {
            console.log('Запрос к API для получения данных пользователя...');
            const userData = await apiClient.getCurrentUser();
            console.log('Данные от API:', userData);
            setUser(userData);
          } catch (apiError) {
            console.log('API запрос не удался, пытаемся восстановить из токена через tokenStorage');
            const fromToken = tokenStorage.getUserFromToken();
            setUser(fromToken);
          }
        } else {
          console.log('Токен не найден или истек');
          setUser(null);
        }
      } catch (error) {
        console.error('Ошибка инициализации аутентификации:', error);
        tokenStorage.removeToken();
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (data: LoginData) => {
    try {
      setError(null);
      setIsLoading(true);
      
      const response = await apiClient.login(data);
      
      tokenStorage.setToken(response.access_token);
      
      if (response.user) {
        setUser(response.user);
      } else {
        try {
          console.log('Получаем данные пользователя после входа...');
          const userData = await apiClient.getCurrentUser();
          console.log('Данные пользователя получены:', userData);
          setUser(userData);
        } catch (apiError) {
          console.log('Не удалось получить данные с сервера, пробуем восстановить пользователя из токена');
          const fromToken = tokenStorage.getUserFromToken();
          if (fromToken) {
            setUser(fromToken);
          } else {
            setUser(null);
            setError('Не удалось получить данные пользователя после входа');
          }
        }
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Ошибка входа';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: RegisterData) => {
    try {
      setError(null);
      setIsLoading(true);
      
      const response = await apiClient.register(data);
      
      tokenStorage.setToken(response.access_token);
      
      if (response.user) {
        setUser(response.user);
      } else {
        
        try {
          console.log('Получаем данные пользователя после регистрации...');
          const userData = await apiClient.getCurrentUser();
          console.log('Данные пользователя получены:', userData);
          setUser(userData);
        } catch (apiError) {
          console.log('Не удалось получить данные с сервера после регистрации, оставляем пользователя неопределенным');
          setUser(null);
          setError('Не удалось получить данные пользователя после регистрации');
        }
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Ошибка регистрации';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      
      await apiClient.logout();
    } catch (error) {
      
      console.error('Ошибка при выходе:', error);
    } finally {
        
      tokenStorage.removeToken();
      setUser(null);
      setError(null);
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
    error,
    setError,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
