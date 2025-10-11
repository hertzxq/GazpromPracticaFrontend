import React, { useState, useEffect } from 'react';
import { tokenStorage } from '../utils/api';
import { Eye, EyeOff, Copy, Check } from 'lucide-react';

const TokenInfo: React.FC = () => {
  const [token, setToken] = useState<string | null>(null);
  const [showToken, setShowToken] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setToken(tokenStorage.getToken());
  }, []);

  const copyToClipboard = async () => {
    if (token) {
      await navigator.clipboard.writeText(token);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const decodeToken = (token: string) => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload;
    } catch {
      return null;
    }
  };

  if (!token) {
    return (
      <div className="bg-gray-100 p-4 rounded-lg">
        <p className="text-gray-600">Токен не найден</p>
      </div>
    );
  }

  const payload = decodeToken(token);

  const isValidUnixSeconds = (v: unknown) => typeof v === 'number' && Number.isFinite(v) && v > 0;

  // Поддерживаем как стандартное JWT поле `exp`, так и альтернативное `expire`
  const expSeconds = (payload?.exp ?? (payload as any)?.expire) as unknown;
  const iatSeconds = payload?.iat as unknown;

  const expDate = isValidUnixSeconds(expSeconds) ? new Date((expSeconds as number) * 1000) : null;
  const iatDate = isValidUnixSeconds(iatSeconds) ? new Date((iatSeconds as number) * 1000) : null;

  const isExpired: boolean | null = expDate ? ((expSeconds as number) < Date.now() / 1000) : null;
  const statusClass = isExpired === true
    ? 'bg-red-100 text-red-800'
    : isExpired === false
      ? 'bg-green-100 text-green-800'
      : 'bg-gray-100 text-gray-800';

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Информация о JWT токене</h3>
        <div className="flex space-x-2">
          <button
            onClick={() => setShowToken(!showToken)}
            className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            {showToken ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
          <button
            onClick={copyToClipboard}
            className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-gray-600">Статус:</span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusClass}`}>
            {isExpired === true ? 'Истек' : isExpired === false ? 'Действителен' : 'Неизвестно'}
          </span>
        </div>

        {payload && (
          <>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-600">Пользователь:</span>
              <span className="text-sm text-gray-900">{payload.email || payload.sub}</span>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-600">Истекает:</span>
              <span className="text-sm text-gray-900">
                {expDate ? expDate.toLocaleString('ru-RU') : 'Не указано'}
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-600">Выдан:</span>
              <span className="text-sm text-gray-900">
                {iatDate ? iatDate.toLocaleString('ru-RU') : 'Не указано'}
              </span>
            </div>
          </>
        )}
      </div>

      {showToken && (
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Токен:
          </label>
          <div className="bg-gray-50 p-3 rounded border font-mono text-xs break-all">
            {token}
          </div>
        </div>
      )}

      {payload && (
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Payload:
          </label>
          <pre className="bg-gray-50 p-3 rounded border text-xs overflow-auto max-h-40">
            {JSON.stringify(payload, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default TokenInfo;
