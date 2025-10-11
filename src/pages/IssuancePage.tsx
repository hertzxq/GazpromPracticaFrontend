import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  User, 
  Package, 
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  FileText,
  RefreshCw
} from 'lucide-react';
import { apiClient, SizItem, IssuanceRecord, tokenStorage } from '../utils/api';

const IssuancePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('new');
  const [form, setForm] = useState({
    sizId: '',
    quantity: 1,
    status: true
  });
  const [sizItems, setSizItems] = useState<SizItem[]>([]);
  const [issuanceHistory, setIssuanceHistory] = useState<IssuanceRecord[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);


  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        const sizData = await apiClient.getSizList();
        setSizItems(sizData);

        const historyData = await apiClient.getIssuanceHistory();
        
        const userCache = new Map<number, string>();
        const enrichedHistory = await Promise.all(historyData.map(async (record) => {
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
            issuedBy: displayName
          };
        }));
        
        setIssuanceHistory(enrichedHistory);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Ошибка загрузки данных');
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const tabs = [
    { id: 'new', name: 'Новая выдача', icon: Plus },
    { id: 'history', name: 'История выдач', icon: FileText }
  ];

  const handleIssuance = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.sizId) {
      setError('Пожалуйста, выберите СИЗ');
      return;
    }

    let userId: number | null = null;
    try {
      const currentUser = await apiClient.getCurrentUser();
      userId = currentUser?.id ?? null;
    } catch (e) {
      userId = null;
    }
    if (!userId) {
      setError('Не удалось получить user_id текущего пользователя');
      return;
    }

    const sizId = Number(form.sizId);
    if (!Number.isFinite(sizId) || sizId <= 0) {
      setError('Неверный ID СИЗ');
      return;
    }

    if (!Number.isFinite(form.quantity) || form.quantity <= 0) {
      setError('Количество должно быть положительным числом');
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      
      const issuanceData = {
        user_id: userId,
        siz_id: sizId,
        quantity: form.quantity,
        status: form.status
      };
      
      console.log('Отправляем данные выдачи:', issuanceData);
      
      await apiClient.createIssuance(issuanceData);

      try {
        const [sizData, historyData] = await Promise.all([
          apiClient.getSizList(),
          apiClient.getIssuanceHistory()
        ]);

        const userCache2 = new Map<number, string>();
        const enrichedHistory = await Promise.all(historyData.map(async (record) => {
          const sizItem = sizData.find(item => item.id === record.siz_id);
          const uid = (record as any).user_id ?? record.employee_id;
          let displayName = userCache2.get(uid) || '';
          if (!displayName) {
            try {
              const u = await apiClient.getCurrentIssuanceUser(uid);
              displayName = u?.username || `Пользователь ${uid}`;
              userCache2.set(uid, displayName);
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
            issuedBy: displayName
          };
        }));
        setIssuanceHistory(enrichedHistory);
      } catch {/* ignore refresh errors */}
      
      setSuccessMessage('СИЗ успешно выдано!');
      setForm({ sizId: '', quantity: 1, status: true });
      
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка при выдаче СИЗ');
    } finally {
      setIsLoading(false);
    }
  };

  const staticIssuanceHistory = [
    {
      id: 1,
      employee_id: 1,
      siz_id: 1,
      quantity: 1,
      status: true,
      employeeName: 'Иванов И.И.',
      sizName: 'Каска защитная белая',
      sizSku: 'HEL-001',
      date: '2024-01-15',
      issuedBy: 'Петров П.П.'
    },
    {
      id: 2,
      employee_id: 2,
      siz_id: 3,
      quantity: 1,
      status: true,
      employeeName: 'Сидорова М.М.',
      sizName: 'Очки защитные прозрачные',
      sizSku: 'GLA-003',
      date: '2024-01-14',
      issuedBy: 'Козлов Д.Д.'
    },
    {
      id: 3,
      employee_id: 3,
      siz_id: 1,
      quantity: 1,
      status: false,
      employeeName: 'Козлов Д.Д.',
      sizName: 'Каска защитная белая',
      sizSku: 'HEL-001',
      date: '2024-01-13',
      issuedBy: 'Петров П.П.'
    }
  ];

  const displayHistory = issuanceHistory.length > 0 ? issuanceHistory : staticIssuanceHistory;

  const getStatusIcon = (status: boolean) => {
    return status 
      ? <CheckCircle className="h-5 w-5 text-green-500" />
      : <Clock className="h-5 w-5 text-yellow-500" />;
  };

  const getStatusText = (status: boolean) => {
    return status ? 'Выдано' : 'Ожидает';
  };

  const getStatusColor = (status: boolean) => {
    return status 
      ? 'bg-green-100 text-green-800'
      : 'bg-yellow-100 text-yellow-800';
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
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Выдача СИЗ
              </h1>
              <p className="text-gray-600">
                Управление выдачей средств индивидуальной защиты сотрудникам
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setError(null);
                  setSuccessMessage(null);
                  const loadData = async () => {
                    try {
                      setIsLoading(true);
                      const sizData = await apiClient.getSizList();
                      setSizItems(sizData);
                      
                      const historyData = await apiClient.getIssuanceHistory();
                      const enrichedHistory = historyData.map((record) => {
                        const sizItem = sizData.find(item => item.id === record.siz_id);
                        const displayName = `Пользователь ${(record as any).user_id ?? record.employee_id}`;
                        return {
                          ...record,
                          employeeName: displayName,
                          sizName: sizItem?.name || `СИЗ ${record.siz_id}`,
                          sizSku: sizItem?.sku || 'N/A',
                          date: new Date().toISOString().split('T')[0],
                          issuedBy: displayName
                        };
                      });
                      setIssuanceHistory(enrichedHistory);
                    } catch (e) {
                      setError(e instanceof Error ? e.message : 'Ошибка загрузки данных');
                    } finally {
                      setIsLoading(false);
                    }
                  };
                  loadData();
                }}
                disabled={isLoading}
                className="bg-gray-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors duration-200 flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`h-5 w-5 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                Обновить
              </motion.button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <tab.icon className="h-5 w-5 mr-2" />
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>
        </motion.div>

        {activeTab === 'new' && (
          <>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg"
          >
            <div className="flex items-center">
              <AlertCircle className="h-5 w-5 mr-2" />
              {error}
            </div>
          </motion.div>
        )}

        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-green-50 border border-green-200 text-green-800 rounded-lg"
          >
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              {successMessage}
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center">
                  <User className="h-5 w-5 text-blue-600 mr-2" />
                  <div>
                    <h3 className="font-medium text-blue-900">Текущий пользователь</h3>
                    <p className="text-sm text-blue-700">
                      СИЗ будет выдано для пользователя: {tokenStorage.getUsernameFromToken() || 'Не определен'}
                    </p>
                  </div>
                </div>
              </div>
              
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Выберите СИЗ
              </h2>
              <div className="space-y-2 max-h-64 overflow-y-auto mb-4">
                {sizItems
                  .filter(item => item.quantity > 0)
                  .map((item) => (
                    <motion.div
                      key={item.id}
                      whileHover={{ scale: 1.02 }}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors duration-200 ${
                        form.sizId === String(item.id) 
                          ? 'border-blue-400 bg-blue-50' 
                          : 'border-gray-200 hover:bg-gray-50'
                      }`}
                      onClick={() => setForm({ ...form, sizId: String(item.id) })}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                            <Package className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">
                              {item.name}
                            </div>
                            <div className="text-sm text-gray-500">
                              {item.sku} • В наличии: {item.quantity} шт.
                            </div>
                          </div>
                        </div>
                        <div className="text-sm text-gray-500">
                          {item.price ? `${Number(item.price).toLocaleString()} ₽` : '—'}
                        </div>
                      </div>
                    </motion.div>
                  ))}
              </div>
              
              <form className="space-y-4" onSubmit={handleIssuance}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Количество</label>
                    <input
                      type="number"
                      min={1}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                      value={form.quantity}
                      onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Статус выдачи</label>
                    <select
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                      value={form.status ? 'true' : 'false'}
                      onChange={(e) => setForm({ ...form, status: e.target.value === 'true' })}
                    >
                      <option value="true">Выдано</option>
                      <option value="false">Ожидает</option>
                    </select>
                  </div>
                </div>
                <div className="flex items-center justify-end space-x-2">
                  <button
                    type="submit"
                    disabled={!form.sizId || isLoading}
                    className="px-5 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50 flex items-center"
                  >
                    {isLoading ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Обработка...
                      </>
                    ) : (
                      'Выдать СИЗ'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
          </>
        )}

        {activeTab === 'history' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">
                История выдач
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Сотрудник
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      СИЗ
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Дата
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Статус
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Выдал
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {displayHistory.map((issuance, index) => (
                    <motion.tr
                      key={issuance.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="hover:bg-gray-50 transition-colors duration-200"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                            <User className="h-4 w-4 text-blue-600" />
                          </div>
                          <div className="text-sm font-medium text-gray-900">
                            {issuance.employeeName}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          <div className="font-medium">{issuance.sizName}</div>
                          <div className="text-gray-500">{issuance.sizSku} • {issuance.quantity} шт.</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center text-sm text-gray-900">
                          <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                          {issuance.date}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {getStatusIcon(issuance.status)}
                          <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(issuance.status)}`}>
                            {getStatusText(issuance.status)}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {issuance.issuedBy}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
};

export default IssuancePage;
