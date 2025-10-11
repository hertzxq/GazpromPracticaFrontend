import React, { useEffect, useState } from 'react';

interface EditSizModalProps {
  isOpen: boolean;
  onClose: () => void;
  initial: {
    id?: number | string;
    name: string;
    sku: string;
    quantity: number;
    status: 'good' | 'critical';
    supplier?: string;
    price?: number;
  } | null;
  onSubmit: (data: {
    id?: number | string;
    name: string;
    sku: string;
    quantity: number;
    status: 'good' | 'critical';
    supplier?: string;
    price?: number;
  }) => Promise<void> | void;
}

const EditSizModal: React.FC<EditSizModalProps> = ({ isOpen, onClose, initial, onSubmit }) => {
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [quantity, setQuantity] = useState(0);
  const [status, setStatus] = useState<'good' | 'critical'>('good');
  const [supplier, setSupplier] = useState('');
  const [price, setPrice] = useState<number | ''>('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && initial) {
      setName(initial.name || '');
      setSku(initial.sku || '');
      setQuantity(initial.quantity || 0);
      setStatus((initial.status as 'good' | 'critical') || 'good');
      setSupplier(initial.supplier || '');
      setPrice(typeof initial.price === 'number' ? initial.price : '');
      setError(null);
    }
  }, [isOpen, initial]);

  if (!isOpen || !initial) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setError(null);
      await onSubmit({
        id: initial.id,
        name,
        sku,
        quantity: Number(quantity),
        status,
        supplier: supplier || undefined,
        price: price === '' ? undefined : Number(price)
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка при обновлении');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold">Редактировать СИЗ</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">✕</button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-md bg-red-50 text-red-700 border border-red-200 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm text-gray-600 mb-1">СИЗ</label>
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
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Статус</label>
              <select className="w-full border rounded-md px-3 py-2" value={status} onChange={(e) => setStatus(e.target.value as 'good' | 'critical')}>
                <option value="good">В наличии</option>
                <option value="critical">Нет в наличии</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Поставщик</label>
              <input className="w-full border rounded-md px-3 py-2" value={supplier} onChange={(e) => setSupplier(e.target.value)} />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Цена (₽)</label>
            <input type="number" step="0.01" className="w-full border rounded-md px-3 py-2" value={price} onChange={(e) => setPrice(e.target.value === '' ? '' : Number(e.target.value))} min={0} />
          </div>

          <div className="flex items-center justify-end space-x-2 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Отмена</button>
            <button type="submit" disabled={submitting} className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50">
              {submitting ? 'Сохранение...' : 'Сохранить'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditSizModal;


