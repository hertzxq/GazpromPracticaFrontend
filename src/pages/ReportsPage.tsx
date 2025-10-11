import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Download, 
  BarChart3,
  Users,
  Package,
  CheckCircle,
  Clock
} from 'lucide-react';
import { apiClient } from '../utils/api';
import { downloadCsvUtf16 } from '../utils/csv';

const ReportsPage: React.FC = () => {
  const [selectedReport, setSelectedReport] = useState('overview');
  const [recentHistory, setRecentHistory] = useState<any[]>([]);
  const [dashboardStats, setDashboardStats] = useState({
    totalItems: 0,
    availableItems: 0,
    totalUsers: 0,
    totalIssuance: 0
  });
  const [loading, setLoading] = useState(true);

  const reportTypes = [
    { id: 'overview', name: 'Общий обзор', icon: BarChart3, color: 'blue' },
    { id: 'issuance', name: 'Выдача СИЗ', icon: Package, color: 'green' },
    { id: 'employees', name: 'По сотрудникам', icon: Users, color: 'purple' },
    { id: 'inventory', name: 'Каталог СИЗ', icon: FileText, color: 'indigo' }
  ];

  const loadDashboardStats = async () => {
    try {
      setLoading(true);
      console.log('📊 Загружаем данные для отчетов...');
      
      const [totalItems, availableItems, totalUsers, totalIssuance] = await Promise.all([
        apiClient.getDashboardCatalogData().catch(err => {
          console.error('Ошибка загрузки totalItems:', err);
          return 0;
        }),
        apiClient.getDashboardCatalogStatusData().catch(err => {
          console.error('Ошибка загрузки availableItems:', err);
          return 0;
        }),
        apiClient.getDashboardUsersData().catch(err => {
          console.error('Ошибка загрузки totalUsers:', err);
          return 0;
        }),
        apiClient.getDashboardIssuanceData().catch(err => {
          console.error('Ошибка загрузки totalIssuance:', err);
          return 0;
        })
      ]);

      setDashboardStats({
        totalItems: totalItems || 0,
        availableItems: availableItems || 0,
        totalUsers: totalUsers || 0,
        totalIssuance: totalIssuance || 0
      });

      console.log('✅ Данные для отчетов загружены:', { totalItems, availableItems, totalUsers, totalIssuance });
    } catch (err) {
      console.error('❌ Ошибка загрузки данных для отчетов:', err);
    } finally {
      setLoading(false);
    }
  };

  const overviewStats = [
    {
      title: 'Всего СИЗ',
      value: (dashboardStats.totalItems || 0).toLocaleString(),
      change: '+12%',
      changeType: 'positive',
      icon: Package,
      color: 'blue'
    },
    {
      title: 'Выдано за период',
      value: (dashboardStats.totalIssuance || 0).toLocaleString(),
      change: '+8%',
      changeType: 'positive',
      icon: CheckCircle,
      color: 'green'
    },
    {
      title: 'Активных сотрудников',
      value: (dashboardStats.totalUsers || 0).toLocaleString(),
      change: '+5%',
      changeType: 'positive',
      icon: Users,
      color: 'purple'
    }
  ];

  useEffect(() => {
    const loadData = async () => {
      try {
        await loadDashboardStats();
        
        const [sizData, history] = await Promise.all([
          apiClient.getSizList(),
          apiClient.getIssuanceHistory()
        ]);

        const userCache = new Map<number, string>();
        const enriched = await Promise.all((history || []).slice(-10).reverse().map(async (record: any) => {
          const sizItem = sizData.find(item => item.id === record.siz_id);
          const uid = (record as any).user_id ?? record.employee_id;
          let displayName = userCache.get(uid) || '';
          if (!displayName) {
            try {
              const u = await apiClient.getCurrentIssuanceUser(uid);
              displayName = u?.username || `Пользователь ${uid}`;
              userCache.set(uid, displayName);
            } catch {
              displayName = `Пользователь ${uid}`;
            }
          }
          return {
            id: record.id,
            employeeName: displayName,
            sizName: sizItem?.name || `СИЗ ${record.siz_id}`,
            quantity: record.quantity,
            status: !!record.status,
            date: new Date().toISOString().split('T')[0]
          };
        }));

        setRecentHistory(enriched);
      } catch {
        setRecentHistory([]);
      }
    };
    loadData();
  }, []);

  

  const getStatusIcon = (status: any) => {
    if (status === true || status === 'completed') return <CheckCircle className="h-4 w-4 text-green-500" />;
    if (status === false || status === 'pending') return <Clock className="h-4 w-4 text-yellow-500" />;
    return <Clock className="h-4 w-4 text-gray-500" />;
  };

  const getStatusText = (status: any) => {
    if (status === true || status === 'completed') return 'Выдано';
    if (status === false || status === 'pending') return 'Ожидает';
    return 'Неизвестно';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Загрузка данных отчетов...</p>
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

            <div className="flex items-end space-x-2" />
          </div>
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
                  {recentHistory.map((issuance, index) => (
                    <motion.div
                      key={issuance.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.6 + index * 0.05 }}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center">
                        {getStatusIcon(issuance.status)}
                        <div className="ml-3">
                          <p className="font-medium text-gray-900">
                            {issuance.employeeName}
                          </p>
                          <p className="text-sm text-gray-600">
                            {issuance.sizName} • {issuance.quantity} шт.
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
              onClick={async () => {
                try {
                    if (selectedReport === 'issuance') {
                    const [rawRows, catalog] = await Promise.all([
                      apiClient.getIssuanceReport(),
                      apiClient.getSizList()
                    ]);

                    const uniqueUserIds = Array.from(new Set((Array.isArray(rawRows) ? rawRows : []).map((r: any) => Number(r.user_id)).filter((v: any) => Number.isFinite(v))));
                    const usersResolved = await Promise.all(uniqueUserIds.map(async (uid) => {
                      try {
                        const u = await apiClient.getCurrentIssuanceUser(uid);
                        return { id: uid, username: String(u?.username || '') };
                      } catch {
                        return { id: uid, username: '' };
                      }
                    }));
                    const userIdToName = new Map<number, string>(usersResolved.map(u => [u.id, u.username]));
                    const sizIdToName = new Map<string | number, string>(
                      (catalog || []).map(item => [item.id as any, String(item.name || '')])
                    );

                    const rows = (Array.isArray(rawRows) ? rawRows : []).map((r: any) => {
                      const userName = userIdToName.get(Number(r.user_id)) || '';
                      const sizName = sizIdToName.get(r.siz_id as any) || String(r.siz_id ?? '');
                      const statusText = r.status ? 'Выдано' : 'Ожидает';
                      return {
                        ID: r.id,
                        Пользователь: userName,
                        СИЗ: sizName,
                        Количество: r.quantity,
                        Статус: statusText
                      };
                    });

                    downloadCsvUtf16('issuance_report.csv', rows, '\t', false);
                    } else if (selectedReport === 'employees') {
                    	const raw = await apiClient.getUsersReport();
                    	const list = Array.isArray(raw) ? raw : (Array.isArray((raw as any)?.data) ? (raw as any).data : []);
                    	const rows = list.map((u: any) => ({
                    	  ID: u.id,
                    	  Пользователь: String(u.username || u.name || ''),
                    	  Email: String(u.email || ''),
                    	}));
					downloadCsvUtf16('users_report.csv', rows, '\t', false);
                    } else if (selectedReport === 'inventory') {
                    	const raw = await apiClient.getCatalogReport();
                    	const rows = (Array.isArray(raw) ? raw : []).map((item: any) => ({
                    	  ID: item.id,
                    	  СИЗ: String(item.name || item.siz || ''),
                    	  Количество: Number(item.quantity ?? item.qty ?? 0),
                    	  Статус: (item.status === true || item.status === 'good') ? 'В наличии' : 'Критично',
                    	}));
					downloadCsvUtf16('catalog_report.csv', rows, '\t', false);
                    } else {
                    	alert('Для выбранного отчета экспорт временно не настроен');
                  }
                } catch (e: any) {
                  alert(e?.message || 'Не удалось сгенерировать отчет');
                }
              }}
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
