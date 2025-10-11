import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Package,
  AlertTriangle,
  CheckCircle,
  
} from 'lucide-react';
import Pagination from '../components/Pagination';
import AddSizModal from '../components/AddSizModal';
import EditSizModal from '../components/EditSizModal';
import { apiClient, SizItem, CreateSizDto } from '../utils/api';

const CatalogPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  // категория отключена
  const [selectedStatus, setSelectedStatus] = useState('all');

  // список категорий удалён

  const statuses = [
    { id: 'all', name: 'Все статусы' },
    { id: 'good', name: 'В наличии' },
    { id: 'critical', name: 'Нет в наличии' }
  ];

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editItem, setEditItem] = useState<SizItem | null>(null);
  const [remoteItems, setRemoteItems] = useState<SizItem[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const sizItems: SizItem[] = [
    {
      id: 1,
      name: 'Каска защитная белая',
      category: 'helmets',
      sku: 'HEL-001',
      quantity: 45,
      minQuantity: 10,
      expiryDate: '2024-12-15',
      status: 'good',
      supplier: 'ООО "Защита+"',
      price: 2500
    },
    {
      id: 2,
      name: 'Перчатки резиновые',
      category: 'gloves',
      sku: 'GLO-002',
      quantity: 8,
      minQuantity: 15,
      expiryDate: '2024-03-20',
      status: 'warning',
      supplier: 'ИП Иванов',
      price: 150
    },
    {
      id: 3,
      name: 'Очки защитные прозрачные',
      category: 'glasses',
      sku: 'GLA-003',
      quantity: 23,
      minQuantity: 5,
      expiryDate: '2025-06-10',
      status: 'good',
      supplier: 'ООО "Безопасность"',
      price: 800
    },
    {
      id: 4,
      name: 'Респиратор FFP2',
      category: 'masks',
      sku: 'RES-004',
      quantity: 0,
      minQuantity: 20,
      expiryDate: '2024-08-30',
      status: 'critical',
      supplier: 'ООО "Медика"',
      price: 120
    },
    {
      id: 5,
      name: 'Сапоги резиновые',
      category: 'shoes',
      sku: 'SHO-005',
      quantity: 12,
      minQuantity: 8,
      expiryDate: '2024-11-25',
      status: 'good',
      supplier: 'ООО "Обувь+"',
      price: 3200
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'good':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'critical':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      default:
        return <Package className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'good':
        return 'В наличии';
      case 'critical':
        return 'Нет в наличии';
      default:
        return 'Неизвестно';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good':
        return 'bg-green-100 text-green-800';
      case 'critical':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const list = await apiClient.getSizList();
        if (!cancelled) setRemoteItems(list);
      } catch (e) {
        // оставляем заглушки, но покажем ошибку
        setLoadError(e instanceof Error ? e.message : 'Ошибка загрузки каталога');
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const items: SizItem[] = remoteItems ?? sizItems;
  const filteredItems = items.filter((item: Partial<SizItem>) => {
    const nameStr = (item.name ?? '').toLowerCase();
    const skuStr = (item.sku ?? '').toLowerCase();
    const statusVal = (item.status as string) ?? 'unknown';
    const matchesSearch = nameStr.includes(searchTerm.toLowerCase()) || skuStr.includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || statusVal === selectedStatus;
    return matchesSearch && matchesStatus;
  }) as SizItem[];

  // Пагинация (клиентская)
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const totalItems = filteredItems.length;
  const paginatedItems = filteredItems.slice((currentPage - 1) * pageSize, currentPage * pageSize);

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
                Каталог СИЗ
              </h1>
              <p className="text-gray-600">
                Управление номенклатурой средств индивидуальной защиты
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsAddOpen(true)}
              className="mt-4 sm:mt-0 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200 flex items-center"
            >
              <Plus className="h-5 w-5 mr-2" />
              Добавить СИЗ
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Поиск по названию или артикулу..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
              />
            </div>

            {/* селектор категории убран */}

            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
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
          </div>
          <div className="mt-4 flex space-x-2">
            <button 
              onClick={() => {
                setSearchTerm('');
                setSelectedStatus('all');
                setCurrentPage(1);
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              Сбросить все фильтры
            </button>
          </div>
        </motion.div>

        {loadError && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-4 p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg">
            {loadError}
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-xl shadow-lg overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    СИЗ
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Артикул
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Количество
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Статус
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Поставщик
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Цена
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Действия
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paginatedItems.map((item: SizItem, index: number) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="hover:bg-gray-50 transition-colors duration-200"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                          <Package className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {item.name}
                          </div>
                          {/* категория удалена */}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {item.sku}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {item.quantity} шт.
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {getStatusIcon(item.status)}
                        <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(item.status)}`}>
                          {getStatusText(item.status)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {item.supplier}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {item.price !== undefined && item.price !== null ? `${Number(item.price).toLocaleString()} ₽` : '—'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          className="text-green-600 hover:text-green-900 transition-colors duration-200"
                          onClick={() => setEditItem(item)}
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          className="text-red-600 hover:text-red-900 transition-colors duration-200"
                          onClick={async () => {
                            try {
                              await apiClient.deleteSiz(item.id ?? '');
                              setRemoteItems((prev) => (prev || items).filter((x) => x.id !== item.id));
                            } catch (e) {
                              setLoadError(e instanceof Error ? e.message : 'Ошибка удаления');
                            }
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8"
        >
          <Pagination
            currentPage={currentPage}
            pageSize={pageSize}
            totalItems={totalItems}
            onPageChange={(p) => setCurrentPage(p)}
            onPageSizeChange={(s) => { setPageSize(s); setCurrentPage(1); }}
          />
        </motion.div>

        <AddSizModal
          isOpen={isAddOpen}
          onClose={() => setIsAddOpen(false)}
          statuses={statuses}
          onSubmit={async (data) => {
            try {
              setLoadError(null);
              const created = await apiClient.createSiz(data as CreateSizDto);
              setRemoteItems((prev: SizItem[] | null) => {
                const base = prev ?? sizItems;
                return [created, ...base];
              });
              setIsAddOpen(false);
            } catch (e) {
              setLoadError(e instanceof Error ? e.message : 'Ошибка добавления СИЗ');
            }
          }}
        />

        <EditSizModal
          isOpen={!!editItem}
          onClose={() => setEditItem(null)}
          initial={editItem ? {
            id: editItem.id,
            name: editItem.name,
            sku: editItem.sku,
            quantity: editItem.quantity,
            status: (editItem.status as 'good' | 'critical') || 'good',
            supplier: editItem.supplier,
            price: editItem.price,
          } : null}
          onSubmit={async (data) => {
            try {
              if (!data.id) throw new Error('Отсутствует ID для обновления');
              await apiClient.updateSiz(data.id, {
                name: data.name,
                sku: data.sku,
                quantity: data.quantity,
                status: data.status,
                supplier: data.supplier,
                price: data.price,
              });
              const list = await apiClient.getSizList();
              setRemoteItems(list);
              setEditItem(null);
            } catch (e) {
              setLoadError(e instanceof Error ? e.message : 'Ошибка обновления');
            }
          }}
        />
      </div>
    </div>
  );
};

export default CatalogPage;
