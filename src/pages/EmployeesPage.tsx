import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  User as UserIcon, 
  Edit, 
  Trash2, 
  Eye,
  Building,
  Shield,
  CheckCircle,
  AlertTriangle,
  RefreshCw
} from 'lucide-react';
import { apiClient, EmployeeWithUser, User } from '../utils/api';

const EmployeesPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedPosition, setSelectedPosition] = useState('all');
  const [selectedSiz, setSelectedSiz] = useState('all');
  
  // Состояние для работы с API
  const [employees, setEmployees] = useState<EmployeeWithUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  const positions = [
    { id: 'all', name: 'Все должности' },
    { id: 'слесарь', name: 'Слесарь' },
    { id: 'менеджер', name: 'Менеджер' },
    { id: 'кладовщик', name: 'Кладовщик' },
    { id: 'оператор', name: 'Оператор' },
    { id: 'инженер', name: 'Инженер' },
    { id: 'специалист', name: 'Специалист' }
  ];

  const sizOptions = [
    { id: 'all', name: 'Все СИЗ' },
    { id: 'unknown', name: 'Не указан' },
    { id: 'каска', name: 'Каска' },
    { id: 'спецодежда', name: 'Спецодежда' },
    { id: 'перчатки', name: 'Перчатки' },
    { id: 'очки', name: 'Очки защитные' },
    { id: 'респиратор', name: 'Респиратор' },
    { id: 'обувь', name: 'Спецобувь' },
    { id: 'комплекс', name: 'Полный комплекс' }
  ];

  // Функция для загрузки сотрудников с данными пользователей
  const loadEmployees = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const employeesData = await apiClient.getEmployees();
      
      // Загружаем данные пользователей для каждого сотрудника
      const employeesWithUsers: EmployeeWithUser[] = await Promise.all(
        employeesData.map(async (employee) => {
          try {
            const userData = await apiClient.getUserById(employee.user_id);
            // Исключаем пароль из данных пользователя для безопасности
            const { password, ...user } = userData;
            return { ...employee, user };
          } catch (userError) {
            console.error(`Ошибка загрузки пользователя ${employee.user_id}:`, userError);
            // Если не удалось загрузить пользователя, создаем заглушку
            const fallbackUser: User = {
              id: employee.user_id,
              username: `Пользователь ${employee.user_id}`,
              email: 'email@unknown.com',
              phone: '+7 (999) 000-00-00'
            };
            return { ...employee, user: fallbackUser };
          }
        })
      );
      
      setEmployees(employeesWithUsers);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка загрузки сотрудников');
      console.error('Ошибка загрузки сотрудников:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Загружаем сотрудников при монтировании компонента
  useEffect(() => {
    loadEmployees();
  }, []);


  const formatPhoneForDisplay = (phone: string) => {
    if (!phone) return 'Не указан';
    const numbers = phone.replace(/\D/g, '');
    if (numbers.length === 11 && numbers.startsWith('7')) {
      return `+7 (${numbers.slice(1, 4)}) ${numbers.slice(4, 7)}-${numbers.slice(7, 9)}-${numbers.slice(9, 11)}`;
    }
    return phone; // Возвращаем как есть, если формат не соответствует
  };



  const getDepartmentName = (department: string) => {
    const departmentMap: {[key: string]: string} = {
      'production': 'Производство',
      'warehouse': 'Склад', 
      'office': 'Офис',
      'maintenance': 'Обслуживание',
      'unknown': 'Не указан'
    };
    return departmentMap[department] || department || 'Не указан';
  };

  const getStatusIcon = (status: boolean) => {
    return status 
      ? <CheckCircle className="h-5 w-5 text-green-500" />
      : <UserIcon className="h-5 w-5 text-gray-400" />;
  };

  const getStatusText = (status: boolean) => {
    return status ? 'Активен' : 'Неактивен';
  };

  const getStatusColor = (status: boolean) => {
    return status 
      ? 'bg-green-100 text-green-800'
      : 'bg-gray-100 text-gray-800';
  };

  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = employee.job_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.siz.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'all' || employee.department === selectedDepartment;
    const matchesStatus = selectedStatus === 'all' || 
                         (selectedStatus === 'active' && employee.status) ||
                         (selectedStatus === 'inactive' && !employee.status);
    const matchesPosition = selectedPosition === 'all' || 
                           employee.job_title.toLowerCase().includes(selectedPosition.toLowerCase());
    const matchesSiz = selectedSiz === 'all' || employee.siz === selectedSiz;
    return matchesSearch && matchesDepartment && matchesStatus && matchesPosition && matchesSiz;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Сотрудники
              </h1>
              <p className="text-gray-600">
                Управление сотрудниками и их СИЗ
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={loadEmployees}
                disabled={isLoading}
                className="bg-gray-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors duration-200 flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`h-5 w-5 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                Обновить
              </motion.button>
            </div>
          </div>
        </motion.div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg"
          >
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2" />
              {error}
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Поиск по имени, email, должности, отделу или СИЗ..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
              />
            </div>

            <div className="relative">
              <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 appearance-none bg-white"
              >
                {departments.map(dept => (
                  <option key={dept.id} value={dept.id}>
                    {dept.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative">
              <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 appearance-none bg-white"
              >
                {statuses.map(status => (
                  <option key={status.id} value={status.id}>
                    {status.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative">
              <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={selectedPosition}
                onChange={(e) => setSelectedPosition(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 appearance-none bg-white"
              >
                {positions.map(position => (
                  <option key={position.id} value={position.id}>
                    {position.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative">
              <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={selectedSiz}
                onChange={(e) => setSelectedSiz(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 appearance-none bg-white"
              >
                {sizOptions.map(siz => (
                  <option key={siz.id} value={siz.id}>
                    {siz.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-4 flex space-x-2">
            <button 
              onClick={() => {
                setSearchTerm('');
                setSelectedDepartment('all');
                setSelectedStatus('all');
                setSelectedPosition('all');
                setSelectedSiz('all');
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              Сбросить все фильтры
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                <UserIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Всего сотрудников</p>
                <p className="text-2xl font-bold text-gray-900">{employees.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Активных</p>
                <p className="text-2xl font-bold text-gray-900">{employees.filter(emp => emp.status).length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                <Shield className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">С СИЗ</p>
                <p className="text-2xl font-bold text-gray-900">{employees.filter(emp => emp.siz && emp.siz !== 'unknown').length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
                <Building className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Отделов</p>
                <p className="text-2xl font-bold text-gray-900">{departments.length - 1}</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white rounded-xl shadow-lg overflow-hidden"
        >
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="flex items-center space-x-3">
                <RefreshCw className="h-6 w-6 animate-spin text-blue-600" />
                <span className="text-gray-600">Загрузка сотрудников...</span>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Сотрудник
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Контакты
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Должность
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Отдел
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    СИЗ
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Статус
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Действия
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredEmployees.map((employee, index) => (
                  <motion.tr
                    key={employee.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="hover:bg-gray-50 transition-colors duration-200"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                          <UserIcon className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {employee.user.username}
                          </div>
                          <div className="text-sm text-gray-500">
                            {employee.job_title} • {getDepartmentName(employee.department)}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        <div className="flex items-center mb-1">
                          <span className="text-gray-400 mr-2">📧</span>
                          {employee.user.email}
                        </div>
                        <div className="flex items-center">
                          <span className="text-gray-400 mr-2">📞</span>
                          {formatPhoneForDisplay(employee.user.phone || '')}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {employee.job_title}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {getDepartmentName(employee.department)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {employee.siz === 'unknown' ? 'Не указан' : employee.siz}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {getStatusIcon(employee.status)}
                        <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(employee.status)}`}>
                          {getStatusText(employee.status)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-900 transition-colors duration-200">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="text-green-600 hover:text-green-900 transition-colors duration-200">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button className="text-red-600 hover:text-red-900 transition-colors duration-200">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 flex items-center justify-between"
        >
          <div className="text-sm text-gray-700">
            Показано {filteredEmployees.length} из {employees.length} записей
          </div>
          <div className="flex space-x-2">
            <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200">
              Предыдущая
            </button>
            <button className="px-3 py-2 bg-blue-600 text-white rounded-lg">
              1
            </button>
            <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200">
              2
            </button>
            <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200">
              Следующая
            </button>
          </div>
        </motion.div>
      </div>

    </div>
  );
};

export default EmployeesPage;
