import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Download, 
  BarChart3,
  Users,
  Package,
  AlertTriangle,
  CheckCircle,
  Clock,
  Filter
} from 'lucide-react';

const ReportsPage: React.FC = () => {
  const [selectedReport, setSelectedReport] = useState('overview');
  const [dateRange, setDateRange] = useState('month');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const reportTypes = [
    { id: 'overview', name: 'Общий обзор', icon: BarChart3, color: 'blue' },
    { id: 'issuance', name: 'Выдача СИЗ', icon: Package, color: 'green' },
    { id: 'expiry', name: 'Истечение сроков', icon: AlertTriangle, color: 'orange' },
    { id: 'employees', name: 'По сотрудникам', icon: Users, color: 'purple' },
    { id: 'inventory', name: 'Остатки', icon: FileText, color: 'indigo' }
  ];

  const dateRanges = [
    { id: 'week', name: 'Неделя' },
    { id: 'month', name: 'Месяц' },
    { id: 'quarter', name: 'Квартал' },
    { id: 'year', name: 'Год' }
  ];

  const departments = [
    { id: 'all', name: 'Все отделы' },
    { id: 'production', name: 'Производство' },
    { id: 'warehouse', name: 'Склад' },
    { id: 'office', name: 'Офис' },
    { id: 'maintenance', name: 'Обслуживание' }
  ];

  const statuses = [
    { id: 'all', name: 'Все статусы' },
    { id: 'active', name: 'Активен' },
    { id: 'inactive', name: 'Неактивен' }
  ];

  const overviewStats = [
    {
      title: 'Всего СИЗ',
      value: '1,247',
      change: '+12%',
      changeType: 'positive',
      icon: Package,
      color: 'blue'
    },
    {
      title: 'Выдано за период',
      value: '156',
      change: '+8%',
      changeType: 'positive',
      icon: CheckCircle,
      color: 'green'
    },
    {
      title: 'Истекает скоро',
      value: '23',
      change: '-3%',
      changeType: 'negative',
      icon: AlertTriangle,
      color: 'orange'
    },
    {
      title: 'Активных сотрудников',
      value: '89',
      change: '+5%',
      changeType: 'positive',
      icon: Users,
      color: 'purple'
    }
  ];

  const recentIssuances = [
    { employee: 'Иванов И.И.', item: 'Каска защитная', date: '2024-01-15', status: 'completed' },
    { employee: 'Петров П.П.', item: 'Перчатки резиновые', date: '2024-01-14', status: 'completed' },
    { employee: 'Сидорова М.М.', item: 'Очки защитные', date: '2024-01-13', status: 'pending' },
    { employee: 'Козлов Д.Д.', item: 'Респиратор FFP2', date: '2024-01-12', status: 'completed' }
  ];

  const expiringItems = [
    { name: 'Каски защитные', count: 15, daysLeft: 7, category: 'Каски' },
    { name: 'Перчатки резиновые', count: 8, daysLeft: 3, category: 'Перчатки' },
    { name: 'Очки защитные', count: 12, daysLeft: 5, category: 'Очки' },
    { name: 'Респираторы FFP2', count: 5, daysLeft: 2, category: 'Респираторы' }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Выдано';
      case 'pending':
        return 'Ожидает';
      default:
        return 'Неизвестно';
    }
  };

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
            Отчеты и аналитика
          </h1>
          <p className="text-gray-600">
            Анализ данных по СИЗ и формирование отчетов
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Тип отчета
              </label>
              <select
                value={selectedReport}
                onChange={(e) => setSelectedReport(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
              >
                {reportTypes.map(report => (
                  <option key={report.id} value={report.id}>
                    {report.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Период
              </label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
              >
                {dateRanges.map(range => (
                  <option key={range.id} value={range.id}>
                    {range.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end space-x-2">
              <button 
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                className={`px-4 py-2 text-sm border rounded-lg transition-colors duration-200 flex items-center ${
                  showAdvancedFilters 
                    ? 'border-blue-500 bg-blue-50 text-blue-700' 
                    : 'border-gray-300 hover:bg-gray-50 text-gray-700'
                }`}
              >
                <Filter className="h-4 w-4 mr-1" />
                {showAdvancedFilters ? 'Скрыть' : 'Фильтры'}
              </button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center text-sm"
              >
                <Download className="h-4 w-4 mr-1" />
                Экспорт
              </motion.button>
            </div>
          </div>
          {showAdvancedFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4 pt-4 border-t border-gray-200"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Отдел
                  </label>
                  <select
                    value={selectedDepartment}
                    onChange={(e) => setSelectedDepartment(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                  >
                    {departments.map(dept => (
                      <option key={dept.id} value={dept.id}>
                        {dept.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Статус
                  </label>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                  >
                    {statuses.map(status => (
                      <option key={status.id} value={status.id}>
                        {status.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-4 flex space-x-2">
                <button 
                  onClick={() => {
                    setSelectedDepartment('all');
                    setSelectedStatus('all');
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                >
                  Сбросить фильтры
                </button>
                <button 
                  onClick={() => setShowAdvancedFilters(false)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  Применить
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8"
        >
          {reportTypes.map((report) => (
            <motion.button
              key={report.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedReport(report.id)}
              className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                selectedReport === report.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3 ${
                report.color === 'blue' ? 'bg-blue-100' :
                report.color === 'green' ? 'bg-green-100' :
                report.color === 'orange' ? 'bg-orange-100' :
                report.color === 'purple' ? 'bg-purple-100' :
                'bg-indigo-100'
              }`}>
                <report.icon className={`h-6 w-6 ${
                  report.color === 'blue' ? 'text-blue-600' :
                  report.color === 'green' ? 'text-green-600' :
                  report.color === 'orange' ? 'text-orange-600' :
                  report.color === 'purple' ? 'text-purple-600' :
                  'text-indigo-600'
                }`} />
              </div>
              <h3 className="text-sm font-medium text-gray-900 text-center">
                {report.name}
              </h3>
            </motion.button>
          ))}
        </motion.div>

        {selectedReport === 'overview' && (
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {overviewStats.map((stat, index) => (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg p-6"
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
                          к прошлому периоду
                        </span>
                      </div>
                    </div>
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      stat.color === 'blue' ? 'bg-blue-100' :
                      stat.color === 'green' ? 'bg-green-100' :
                      stat.color === 'orange' ? 'bg-orange-100' :
                      'bg-purple-100'
                    }`}>
                      <stat.icon className={`h-6 w-6 ${
                        stat.color === 'blue' ? 'text-blue-600' :
                        stat.color === 'green' ? 'text-green-600' :
                        stat.color === 'orange' ? 'text-orange-600' :
                        'text-purple-600'
                      }`} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-6">
                  Последние выдачи
                </h2>
                <div className="space-y-4">
                  {recentIssuances.map((issuance, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center">
                        {getStatusIcon(issuance.status)}
                        <div className="ml-3">
                          <p className="font-medium text-gray-900">
                            {issuance.employee}
                          </p>
                          <p className="text-sm text-gray-600">
                            {issuance.item}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-900">
                          {issuance.date}
                        </p>
                        <p className="text-xs text-gray-500">
                          {getStatusText(issuance.status)}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-6">
                  Истекает скоро
                </h2>
                <div className="space-y-4">
                  {expiringItems.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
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
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">
                          {item.category}
                        </span>
                        <div className="flex items-center">
                          <AlertTriangle className="h-4 w-4 text-orange-500 mr-2" />
                          <span className="text-sm text-orange-700">
                            {item.daysLeft} дней
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        )}

        {selectedReport !== 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-xl shadow-lg p-12 text-center"
          >
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Отчет "{reportTypes.find(r => r.id === selectedReport)?.name}"
            </h3>
            <p className="text-gray-500 mb-6">
              Здесь будет отображаться выбранный тип отчета
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Сгенерировать отчет
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ReportsPage;
