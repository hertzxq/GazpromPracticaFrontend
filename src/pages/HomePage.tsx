import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Users, 
  Package, 
  CheckCircle
} from 'lucide-react';
import { apiClient, IssuanceRecord, SizItem, tokenStorage } from '../utils/api';

const DashboardPage: React.FC = () => {
  const [recentIssuances, setRecentIssuances] = useState<IssuanceRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState([
    { title: 'Всего СИЗ', value: '—', change: '+0%', changeType: 'positive', icon: Shield, color: 'blue' as const },
    { title: 'Сотрудников', value: '—', change: '+0%', changeType: 'positive', icon: Users, color: 'green' as const },
    { title: 'Выдано СИЗ', value: '—', change: '+0%', changeType: 'positive', icon: Package, color: 'purple' as const },
    { title: 'В наличии', value: '—', change: '+0%', changeType: 'positive', icon: CheckCircle, color: 'green' as const }
  ]);

  useEffect(() => {
    const loadRecentIssuances = async () => {
      try {
        setIsLoading(true);
        

        const [issuanceRes, sizRes, usersRes] = await Promise.allSettled([
          apiClient.getIssuanceHistory(),
          apiClient.getSizList(),
          apiClient.getUsers()
        ]);

        const issuanceData = issuanceRes.status === 'fulfilled' ? issuanceRes.value : [];
        const sizData: SizItem[] = sizRes.status === 'fulfilled' ? sizRes.value : [];
        const usersData = usersRes.status === 'fulfilled' ? usersRes.value : [];


        const userCache = new Map<number, string>();
        const enrichedIssuances = await Promise.all(((issuanceData as IssuanceRecord[])
          .slice(0, 4)
          .map(async (record) => {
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
              ...record,
              employeeName: displayName,
              sizName: sizItem?.name || `СИЗ ${record.siz_id}`,
              sizSku: sizItem?.sku || 'N/A',
              date: new Date().toISOString().split('T')[0],
              issuedBy: tokenStorage.getUsernameFromToken() || 'Система'
            };
          })));

        setRecentIssuances(enrichedIssuances);


        const totalInCatalog = sizData.reduce((sum, s) => sum + Number(s.quantity || 0), 0);
        const totalIssued = (issuanceData as IssuanceRecord[])
          .filter(r => !!r.status)
          .reduce((sum, r) => sum + Number(r.quantity || 0), 0);
        const fallbackUniqueFromIssuance = new Set((issuanceData as IssuanceRecord[]).map(r => (r as any).user_id ?? r.employee_id)).size;
        const uniqueUsers = Array.isArray(usersData) && usersData.length > 0 ? usersData.length : fallbackUniqueFromIssuance;
        const availableNow = Math.max(totalInCatalog - totalIssued, 0);

        setStats([
          { title: 'Всего СИЗ', value: totalInCatalog.toLocaleString('ru-RU'), change: '+0%', changeType: 'positive', icon: Shield, color: 'blue' },
          { title: 'Сотрудников', value: uniqueUsers.toLocaleString('ru-RU'), change: '+0%', changeType: 'positive', icon: Users, color: 'green' },
          { title: 'Выдано СИЗ', value: totalIssued.toLocaleString('ru-RU'), change: '+0%', changeType: 'positive', icon: Package, color: 'purple' },
          { title: 'В наличии', value: availableNow.toLocaleString('ru-RU'), change: '+0%', changeType: 'positive', icon: CheckCircle, color: 'green' }
        ]);
      } catch (error) {
        console.error('Ошибка загрузки последних выдач:', error);

        setRecentIssuances([
          {
            id: 1,
            employee_id: 1,
            siz_id: 1,
            quantity: 1,
            status: true,
            employeeName: 'Иванов И.И.',
            sizName: 'Каска защитная белая',
            sizSku: 'HEL-001',
            date: new Date().toISOString().split('T')[0],
            issuedBy: 'Система'
          }
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    loadRecentIssuances();
  }, []);

    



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

        <div className="grid grid-cols-1 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Последние выдачи
            </h2>
            <div className="space-y-4">
              {isLoading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="text-gray-500">Загрузка последних выдач...</div>
                </div>
              ) : recentIssuances.length === 0 ? (
                <div className="flex items-center justify-center py-8">
                  <div className="text-gray-500">Нет данных о выдачах</div>
                </div>
              ) : (
                recentIssuances.map((issuance, index) => (
                  <motion.div
                    key={issuance.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                  >
                    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-blue-100">
                      <Package className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">
                        {issuance.sizName}
                      </p>
                      <p className="text-sm text-gray-600">
                        {issuance.employeeName} • {issuance.quantity} шт. • {issuance.date}
                      </p>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
