import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Package, 
  Users, 
  CheckCircle, 
  BarChart3,
  TrendingUp,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import { apiClient } from '../utils/api';

interface DashboardStats {
  totalItems: number;
  availableItems: number;
  totalUsers: number;
  totalIssuance: number;
}

const DashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalItems: 0,
    availableItems: 0,
    totalUsers: 0,
    totalIssuance: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      console.log('🔄 Загружаем данные dashboard...');
      
      let totalItems = 0;
      let availableItems = 0;
      let totalUsers = 0;
      let totalIssuance = 0;

      try {
        console.log('📦 Загружаем общее количество товаров...');
        totalItems = await apiClient.getDashboardCatalogData();
        console.log('✅ Общее количество товаров:', totalItems);
      } catch (err) {
        console.error('❌ Ошибка загрузки общего количества товаров:', err);
      }

      try {
        console.log('📦 Загружаем товары в наличии...');
        availableItems = await apiClient.getDashboardCatalogStatusData();
        console.log('✅ Товары в наличии:', availableItems);
      } catch (err) {
        console.error('❌ Ошибка загрузки товаров в наличии:', err);
      }

      try {
        console.log('👥 Загружаем количество сотрудников...');
        totalUsers = await apiClient.getDashboardUsersData();
        console.log('✅ Количество сотрудников:', totalUsers);
      } catch (err) {
        console.error('❌ Ошибка загрузки количества сотрудников:', err);
      }

      try {
        console.log('📊 Загружаем количество выданных СИЗ...');
        totalIssuance = await apiClient.getDashboardIssuanceData();
        console.log('✅ Количество выданных СИЗ:', totalIssuance);
      } catch (err) {
        console.error('❌ Ошибка загрузки количества выданных СИЗ:', err);
      }

      const finalStats = {
        totalItems: totalItems || 0,
        availableItems: availableItems || 0,
        totalUsers: totalUsers || 0,
        totalIssuance: totalIssuance || 0
      };

      console.log('🎯 Финальные данные dashboard:', finalStats);

      setStats(finalStats);
    } catch (err: any) {
      console.error('💥 Общая ошибка загрузки данных dashboard:', err);
      setError(err.message || 'Ошибка загрузки данных');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const dashboardCards = [
    {
      title: 'Всего товаров',
      value: (stats.totalItems || 0).toLocaleString(),
      icon: Package,
      color: 'blue',
      description: 'Общее количество товаров в каталоге'
    },
    {
      title: 'Товары в наличии',
      value: (stats.availableItems || 0).toLocaleString(),
      icon: CheckCircle,
      color: 'green',
      description: 'Товары доступные для выдачи'
    },
    {
      title: 'Сотрудники',
      value: (stats.totalUsers || 0).toLocaleString(),
      icon: Users,
      color: 'purple',
      description: 'Общее количество сотрудников'
    },
    {
      title: 'Выдано СИЗ',
      value: (stats.totalIssuance || 0).toLocaleString(),
      icon: BarChart3,
      color: 'orange',
      description: 'Общее количество выданных СИЗ'
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'blue':
        return {
          bg: 'bg-blue-100',
          text: 'text-blue-600',
          border: 'border-blue-200'
        };
      case 'green':
        return {
          bg: 'bg-green-100',
          text: 'text-green-600',
          border: 'border-green-200'
        };
      case 'purple':
        return {
          bg: 'bg-purple-100',
          text: 'text-purple-600',
          border: 'border-purple-200'
        };
      case 'orange':
        return {
          bg: 'bg-orange-100',
          text: 'text-orange-600',
          border: 'border-orange-200'
        };
      default:
        return {
          bg: 'bg-gray-100',
          text: 'text-gray-600',
          border: 'border-gray-200'
        };
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <RefreshCw className="h-8 w-8 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Загрузка данных dashboard...</p>
        </motion.div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md mx-auto p-6"
        >
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Ошибка загрузки данных
          </h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={loadDashboardData}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Попробовать снова
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Dashboard
              </h1>
              <p className="text-gray-600">
                Обзор ключевых показателей системы СИЗ
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={loadDashboardData}
              className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors duration-200"
            >
              <RefreshCw className="h-4 w-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-700">Обновить</span>
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {dashboardCards.map((card, index) => {
            const colors = getColorClasses(card.color);
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                className={`bg-white rounded-xl shadow-lg p-6 border ${colors.border} hover:shadow-xl transition-shadow duration-200`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colors.bg}`}>
                    <card.icon className={`h-6 w-6 ${colors.text}`} />
                  </div>
                  <TrendingUp className="h-4 w-4 text-gray-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">
                    {card.title}
                  </p>
                  <p className="text-3xl font-bold text-gray-900 mb-2">
                    {card.value}
                  </p>
                  <p className="text-xs text-gray-500">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Статистика по товарам - Круговая диаграмма */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Статистика по товарам
            </h2>
            
            <div className="flex items-center justify-center mb-6">
              <div className="relative w-48 h-48">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="8"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="8"
                    strokeDasharray={`${(stats.availableItems || 0) / (stats.totalItems || 1) * 251.2} 251.2`}
                    strokeLinecap="round"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="8"
                    strokeDasharray={`${((stats.totalItems || 0) - (stats.availableItems || 0)) / (stats.totalItems || 1) * 251.2} 251.2`}
                    strokeDashoffset={`-${(stats.availableItems || 0) / (stats.totalItems || 1) * 251.2}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">
                      {(stats.totalItems || 0).toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-500">Всего</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-green-500 rounded-full mr-3"></div>
                  <span className="text-sm font-medium text-gray-700">В наличии</span>
                </div>
                <span className="text-lg font-bold text-green-600">
                  {(stats.availableItems || 0).toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-red-500 rounded-full mr-3"></div>
                  <span className="text-sm font-medium text-gray-700">Недоступно</span>
                </div>
                <span className="text-lg font-bold text-red-600">
                  {((stats.totalItems || 0) - (stats.availableItems || 0)).toLocaleString()}
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Активность системы
            </h2>
            
            <div className="mb-6">
              <div className="h-32 flex items-end justify-between space-x-1">
                {[1, 2, 3, 4, 5, 6, 7].map((day, index) => (
                  <motion.div
                    key={day}
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.random() * 60 + 20}%` }}
                    transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
                    className="bg-gradient-to-t from-blue-500 to-blue-300 rounded-t-lg flex-1"
                  />
                ))}
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>Пн</span>
                <span>Вт</span>
                <span>Ср</span>
                <span>Чт</span>
                <span>Пт</span>
                <span>Сб</span>
                <span>Вс</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center mr-3">
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Сотрудники</div>
                      <div className="text-sm text-gray-600">Активные пользователи</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-purple-600">
                      {(stats.totalUsers || 0).toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center mr-3">
                      <BarChart3 className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Выдано СИЗ</div>
                      <div className="text-sm text-gray-600">За все время</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-orange-600">
                      {(stats.totalIssuance || 0).toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center mr-3">
                      <TrendingUp className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Среднее на сотрудника</div>
                      <div className="text-sm text-gray-600">Эффективность выдачи</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-indigo-600">
                      {(stats.totalUsers || 0) > 0 ? Math.round((stats.totalIssuance || 0) / (stats.totalUsers || 1)) : 0}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
