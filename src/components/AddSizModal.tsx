import React, { useState } from 'react';

interface AddSizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    name: string;
    sku: string;
    quantity: number;
    status: string;
    supplier?: string;
    price?: number;
  }) => Promise<void> | void;
  statuses?: { id: string; name: string }[];
}

const AddSizModal: React.FC<AddSizModalProps> = ({ isOpen, onClose, onSubmit, statuses = [] }) => {
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [quantity, setQuantity] = useState(0);
  const [status, setStatus] = useState('good');
  const [supplier, setSupplier] = useState('');
  const [price, setPrice] = useState<number | ''>('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setError(null);
      await onSubmit({
        name,
        sku,
        quantity: Number(quantity),
        status,
        supplier: supplier || undefined,
        price: price === '' ? undefined : Number(price)
      });
      setName('');
      setSku('');
      setQuantity(0);
      setStatus('good');
      setSupplier('');
      setPrice('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка при добавлении');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold">Добавить СИЗ</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">✕</button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-md bg-red-50 text-red-700 border border-red-200 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Название</label>
            <input className="w-full border rounded-md px-3 py-2" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Артикул</label>
              <input className="w-full border rounded-md px-3 py-2" value={sku} onChange={(e) => setSku(e.target.value)} required />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Количество</label>
              <input type="number" className="w-full border rounded-md px-3 py-2" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} min={0} required />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Статус</label>
              <select className="w-full border rounded-md px-3 py-2" value={status} onChange={(e) => setStatus(e.target.value)}>
                {(statuses.length ? statuses.filter(s => s.id !== 'all') : [
                  { id: 'good', name: 'В наличии' },
                  { id: 'critical', name: 'Нет в наличии' },
                ]).map(opt => (
                  <option key={opt.id} value={opt.id}>{opt.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Поставщик</label>
            <input className="w-full border rounded-md px-3 py-2" value={supplier} onChange={(e) => setSupplier(e.target.value)} />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Цена (₽)</label>
            <input type="number" step="0.01" className="w-full border rounded-md px-3 py-2" value={price} onChange={(e) => setPrice(e.target.value === '' ? '' : Number(e.target.value))} min={0} />
          </div>

          <div className="flex items-center justify-end space-x-2 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Отмена</button>
            <button type="submit" disabled={submitting} className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50">
              {submitting ? 'Сохранение...' : 'Добавить'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSizModal;


