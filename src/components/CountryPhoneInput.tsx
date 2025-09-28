import React, { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';

interface Country {
  code: string;
  name: string;
  flag: string;
  format: string;
  placeholder: string;
  mask: string;
}

const countries: Country[] = [
  { code: 'RU', name: 'Россия', flag: '🇷🇺', format: '+7 (999) 123-45-67', placeholder: '+7 (999) 123-45-67', mask: '+7 (999) 999-99-99' },
  { code: 'KZ', name: 'Казахстан', flag: '🇰🇿', format: '+7 (999) 123-45-67', placeholder: '+7 (999) 123-45-67', mask: '+7 (999) 999-99-99' },
  { code: 'BY', name: 'Беларусь', flag: '🇧🇾', format: '+375 (99) 123-45-67', placeholder: '+375 (99) 123-45-67', mask: '+375 (99) 999-99-99' },
  { code: 'UA', name: 'Украина', flag: '🇺🇦', format: '+380 (99) 123-45-67', placeholder: '+380 (99) 123-45-67', mask: '+380 (99) 999-99-99' },
  { code: 'US', name: 'США', flag: '🇺🇸', format: '+1 (999) 123-4567', placeholder: '+1 (999) 123-4567', mask: '+1 (999) 999-9999' },
  { code: 'DE', name: 'Германия', flag: '🇩🇪', format: '+49 999 12345678', placeholder: '+49 999 12345678', mask: '+49 999 99999999' },
];

interface CountryPhoneInputProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  className?: string;
}

const CountryPhoneInput: React.FC<CountryPhoneInputProps> = ({
  value,
  onChange,
  label = "Телефон",
  className = ""
}) => {
  const [selectedCountry, setSelectedCountry] = useState<Country>(countries[0]);
  const [isOpen, setIsOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');

  const formatPhoneNumber = (input: string, country: Country): string => {
    const cleaned = input.replace(/\D/g, '');
    const countryCode = country.code === 'RU' || country.code === 'KZ' ? '7' : 
                       country.code === 'BY' ? '375' :
                       country.code === 'UA' ? '380' :
                       country.code === 'US' ? '1' : '49';
    
    let phone = cleaned;
    
    // Применяем маску в зависимости от страны
    if (country.code === 'RU' || country.code === 'KZ') {
      if (phone.startsWith('8')) phone = '7' + phone.slice(1);
      if (!phone.startsWith('7') && phone.length > 0) phone = '7' + phone;
      phone = phone.slice(0, 11);
      
      if (phone.length === 0) return '';
      if (phone.length <= 1) return `+${phone}`;
      if (phone.length <= 4) return `+${phone.slice(0, 1)} (${phone.slice(1)})`;
      if (phone.length <= 7) return `+${phone.slice(0, 1)} (${phone.slice(1, 4)}) ${phone.slice(4)}`;
      if (phone.length <= 9) return `+${phone.slice(0, 1)} (${phone.slice(1, 4)}) ${phone.slice(4, 7)}-${phone.slice(7)}`;
      return `+${phone.slice(0, 1)} (${phone.slice(1, 4)}) ${phone.slice(4, 7)}-${phone.slice(7, 9)}-${phone.slice(9)}`;
    }
    
    // Для других стран - упрощенное форматирование
    return `+${phone}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    const formatted = formatPhoneNumber(inputValue, selectedCountry);
    setPhoneNumber(formatted);
    onChange(formatted);
  };

  const handleCountryChange = (country: Country) => {
    setSelectedCountry(country);
    setIsOpen(false);
    // Переформатируем номер для новой страны
    const formatted = formatPhoneNumber(phoneNumber, country);
    setPhoneNumber(formatted);
    onChange(formatted);
  };

  return (
    <div className={`space-y-2 ${className}`}>
      <label className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      
      <div className="flex">
        {/* Выбор страны */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center space-x-2 px-3 py-3 border border-r-0 border-gray-300 rounded-l-lg bg-gray-50 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
          >
            <span className="text-lg">{selectedCountry.flag}</span>
            <span className="text-sm font-medium">{selectedCountry.code}</span>
            <ChevronDown className="h-4 w-4 text-gray-500" />
          </button>
          
          {isOpen && (
            <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-300 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
              {countries.map((country) => (
                <button
                  key={country.code}
                  type="button"
                  onClick={() => handleCountryChange(country)}
                  className="w-full flex items-center space-x-3 px-4 py-2 text-left hover:bg-gray-100 transition-colors duration-200"
                >
                  <span className="text-lg">{country.flag}</span>
                  <div>
                    <div className="font-medium text-sm">{country.name}</div>
                    <div className="text-xs text-gray-500">{country.format}</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
        
        {/* Поле ввода номера */}
        <div className="flex-1 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Phone className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="tel"
            value={phoneNumber}
            onChange={handlePhoneChange}
            placeholder={selectedCountry.placeholder}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
          />
        </div>
      </div>
    </div>
  );
};

export default CountryPhoneInput;
