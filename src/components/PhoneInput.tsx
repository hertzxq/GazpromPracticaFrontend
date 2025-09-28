import React, { useState, useEffect } from 'react';
import { Phone, Check, X } from 'lucide-react';

interface PhoneInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  className?: string;
  country?: string;
}

const PhoneInput: React.FC<PhoneInputProps> = ({
  value,
  onChange,
  placeholder = "+7 (999) 123-45-67",
  label = "Телефон",
  className = "",
  country = "RU"
}) => {
  const [focused, setFocused] = useState(false);
  const [isValid, setIsValid] = useState(false);
  const [formattedValue, setFormattedValue] = useState(value);

  // Форматирование номера телефона для России
  const formatPhoneNumber = (input: string): string => {
    // Удаляем все нецифровые символы
    const cleaned = input.replace(/\D/g, '');
    
    // Если номер начинается с 8, заменяем на 7
    let phone = cleaned.startsWith('8') ? '7' + cleaned.slice(1) : cleaned;
    
    // Если номер не начинается с 7, добавляем 7
    if (!phone.startsWith('7') && phone.length > 0) {
      phone = '7' + phone;
    }

    // Ограничиваем длину до 11 цифр
    phone = phone.slice(0, 11);

    // Форматируем в зависимости от длины
    if (phone.length === 0) return '';
    if (phone.length <= 1) return `+${phone}`;
    if (phone.length <= 4) return `+${phone.slice(0, 1)} (${phone.slice(1)})`;
    if (phone.length <= 7) return `+${phone.slice(0, 1)} (${phone.slice(1, 4)}) ${phone.slice(4)}`;
    if (phone.length <= 9) return `+${phone.slice(0, 1)} (${phone.slice(1, 4)}) ${phone.slice(4, 7)}-${phone.slice(7)}`;
    return `+${phone.slice(0, 1)} (${phone.slice(1, 4)}) ${phone.slice(4, 7)}-${phone.slice(7, 9)}-${phone.slice(9)}`;
  };

  // Валидация номера телефона
  const validatePhone = (phone: string): boolean => {
    const cleaned = phone.replace(/\D/g, '');
    return cleaned.length === 11 && cleaned.startsWith('7');
  };

  // Обработка изменения значения
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    const formatted = formatPhoneNumber(inputValue);
    
    setFormattedValue(formatted);
    onChange(formatted);
    
    // Проверяем валидность
    const valid = validatePhone(formatted);
    setIsValid(valid);
  };

  // Обработка вставки из буфера обмена
  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData('text');
    const formatted = formatPhoneNumber(pastedText);
    
    setFormattedValue(formatted);
    onChange(formatted);
    
    const valid = validatePhone(formatted);
    setIsValid(valid);
  };

  // Обработка клавиш
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Разрешаем: Backspace, Delete, Tab, Escape, Enter, стрелки
    if ([8, 9, 27, 13, 46, 37, 38, 39, 40].includes(e.keyCode)) {
      return;
    }
    
    // Разрешаем Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
    if (e.ctrlKey && [65, 67, 86, 88].includes(e.keyCode)) {
      return;
    }
    
    // Разрешаем только цифры
    if (!/[0-9]/.test(e.key)) {
      e.preventDefault();
    }
  };

  // Обновляем состояние при изменении внешнего значения
  useEffect(() => {
    if (value !== formattedValue) {
      const formatted = formatPhoneNumber(value);
      setFormattedValue(formatted);
      setIsValid(validatePhone(formatted));
    }
  }, [value, formattedValue]);

  return (
    <div className={`space-y-2 ${className}`}>
      <label className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Phone className={`h-5 w-5 transition-colors duration-200 ${
            focused ? 'text-blue-500' : 'text-gray-400'
          }`} />
        </div>
        
        <input
          type="tel"
          value={formattedValue}
          onChange={handleChange}
          onPaste={handlePaste}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          className={`w-full pl-10 pr-12 py-3 border rounded-lg transition-all duration-200 ${
            focused 
              ? 'border-blue-500 ring-2 ring-blue-200' 
              : isValid && formattedValue
                ? 'border-green-500 ring-1 ring-green-200'
                : 'border-gray-300 hover:border-gray-400'
          } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
        />
        
        {/* Индикатор валидности */}
        {formattedValue && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            {isValid ? (
              <Check className="h-5 w-5 text-green-500" />
            ) : (
              <X className="h-5 w-5 text-red-500" />
            )}
          </div>
        )}
      </div>

      {/* Подсказка по формату */}
      {focused && !isValid && formattedValue && (
        <div className="text-xs text-red-600 flex items-center space-x-1">
          <X className="h-3 w-3" />
          <span>Введите корректный номер телефона</span>
        </div>
      )}

      {/* Успешная валидация */}
      {isValid && formattedValue && (
        <div className="text-xs text-green-600 flex items-center space-x-1">
          <Check className="h-3 w-3" />
          <span>Номер телефона корректен</span>
        </div>
      )}

      {/* Информация о формате */}
      {focused && !formattedValue && (
        <div className="text-xs text-gray-500">
          Введите номер в формате: +7 (999) 123-45-67
        </div>
      )}
    </div>
  );
};

export default PhoneInput;
