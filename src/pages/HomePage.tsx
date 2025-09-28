import React from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Users, 
  Package, 
  AlertTriangle, 
  CheckCircle,
  Clock,
  FileText
} from 'lucide-react';

const DashboardPage: React.FC = () => {
  const stats = [
    {
      title: 'Всего СИЗ',
      value: '1,247',
      change: '+12%',
      changeType: 'positive',
      icon: Shield,
      color: 'blue'
    },
    {
      title: 'Сотрудников',
      value: '156',
      change: '+5%',
      changeType: 'positive',
      icon: Users,
      color: 'green'
    },
    {
      title: 'Выдано СИЗ',
      value: '892',
      change: '+8%',
      changeType: 'positive',
      icon: Package,
      color: 'purple'
    },
    {
      title: 'Истекает скоро',
      value: '23',
      change: '-3%',
      changeType: 'negative',
      icon: AlertTriangle,
      color: 'orange'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      action: 'Выданы каски',
      user: 'Иванов И.И.',
      time: '2 минуты назад',
      type: 'issuance'
    },
    {
      id: 2,
      action: 'Добавлены новые СИЗ',
      user: 'Петров П.П.',
      time: '15 минут назад',
      type: 'add'
    },
    {
      id: 3,
      action: 'Обновлен каталог',
      user: 'Сидорова М.М.',
      time: '1 час назад',
      type: 'update'
    },
    {
      id: 4,
      action: 'Создан отчет',
      user: 'Козлов Д.Д.',
      time: '2 часа назад',
      type: 'report'
    }
  ];

  const expiringSoon = [
    { name: 'Каски защитные', count: 15, daysLeft: 7 },
    { name: 'Перчатки резиновые', count: 8, daysLeft: 3 },
    { name: 'Очки защитные', count: 12, daysLeft: 5 }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Дашборд СИЗ-Контроль
          </h1>
          <p className="text-gray-600">
            Обзор системы управления средствами индивидуальной защиты
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                  <div className="flex items-center mt-2">
                    <span className={`text-sm font-medium ${
                      stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">
                      с прошлого месяца
                    </span>
                  </div>
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  stat.color === 'blue' ? 'bg-blue-100' :
                  stat.color === 'green' ? 'bg-green-100' :
                  stat.color === 'purple' ? 'bg-purple-100' :
                  'bg-orange-100'
                }`}>
                  <stat.icon className={`h-6 w-6 ${
                    stat.color === 'blue' ? 'text-blue-600' :
                    stat.color === 'green' ? 'text-green-600' :
                    stat.color === 'purple' ? 'text-purple-600' :
                    'text-orange-600'
                  }`} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Последние действия
            </h2>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    activity.type === 'issuance' ? 'bg-blue-100' :
                    activity.type === 'add' ? 'bg-green-100' :
                    activity.type === 'update' ? 'bg-yellow-100' :
                    'bg-purple-100'
                  }`}>
                    {activity.type === 'issuance' ? <Package className="h-5 w-5 text-blue-600" /> :
                     activity.type === 'add' ? <CheckCircle className="h-5 w-5 text-green-600" /> :
                     activity.type === 'update' ? <Clock className="h-5 w-5 text-yellow-600" /> :
                     <FileText className="h-5 w-5 text-purple-600" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">
                      {activity.action}
                    </p>
                    <p className="text-sm text-gray-600">
                      {activity.user} • {activity.time}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Истекает скоро
            </h2>
            <div className="space-y-4">
              {expiringSoon.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  className="p-4 bg-orange-50 rounded-lg border border-orange-200"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900">
                      {item.name}
                    </h3>
                    <span className="text-sm font-bold text-orange-600">
                      {item.count} шт.
                    </span>
                  </div>
                  <div className="flex items-center">
                    <AlertTriangle className="h-4 w-4 text-orange-500 mr-2" />
                    <span className="text-sm text-orange-700">
                      {item.daysLeft} дней до истечения
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
