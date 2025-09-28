import React, { useState } from 'react';
import { Eye, EyeOff, Check } from 'lucide-react';

interface PasswordInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  showStrength?: boolean;
  className?: string;
}

const PasswordInput: React.FC<PasswordInputProps> = ({
  value,
  onChange,
  placeholder = "Введите пароль",
  label = "Пароль",
  showStrength = false,
  className = ""
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState(false);

  const getPasswordStrength = (password: string) => {
    let score = 0;
    const checks = {
      length: password.length >= 8,
      lowercase: /[a-z]/.test(password),
      uppercase: /[A-Z]/.test(password),
      number: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    };

    score = Object.values(checks).filter(Boolean).length;

    return {
      score,
      checks,
      level: score < 2 ? 'weak' : score < 4 ? 'medium' : 'strong',
      color: score < 2 ? 'red' : score < 4 ? 'yellow' : 'green'
    };
  };

  const strength = showStrength ? getPasswordStrength(value) : null;

  return (
    <div className={`space-y-2 ${className}`}>
      <label className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      
      <div className="relative">
        <input
          type={showPassword ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          className={`w-full px-4 py-3 pr-12 border rounded-lg transition-all duration-200 ${
            focused 
              ? 'border-blue-500 ring-2 ring-blue-200' 
              : 'border-gray-300 hover:border-gray-400'
          } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
        />
        
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
        >
          {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
        </button>
      </div>

      {showStrength && value && (
        <div className="space-y-2">
          {/* Индикатор силы пароля */}
          <div className="flex items-center space-x-2">
            <div className="flex-1 bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  strength?.color === 'red' ? 'bg-red-500' :
                  strength?.color === 'yellow' ? 'bg-yellow-500' : 'bg-green-500'
                }`}
                style={{ width: `${(strength?.score || 0) * 20}%` }}
              />
            </div>
            <span className={`text-xs font-medium ${
              strength?.color === 'red' ? 'text-red-600' :
              strength?.color === 'yellow' ? 'text-yellow-600' : 'text-green-600'
            }`}>
              {strength?.level === 'weak' ? 'Слабый' :
               strength?.level === 'medium' ? 'Средний' : 'Сильный'}
            </span>
          </div>

          {/* Чек-лист требований */}
          <div className="grid grid-cols-1 gap-1 text-xs">
            <div className={`flex items-center space-x-2 ${
              strength?.checks.length ? 'text-gray-600' : 'text-gray-400'
            }`}>
              <Check className={`h-3 w-3 ${strength?.checks.length ? 'text-green-500' : 'text-gray-300'}`} />
              <span>Минимум 8 символов</span>
            </div>
            <div className={`flex items-center space-x-2 ${
              strength?.checks.lowercase ? 'text-gray-600' : 'text-gray-400'
            }`}>
              <Check className={`h-3 w-3 ${strength?.checks.lowercase ? 'text-green-500' : 'text-gray-300'}`} />
              <span>Строчные буквы (a-z)</span>
            </div>
            <div className={`flex items-center space-x-2 ${
              strength?.checks.uppercase ? 'text-gray-600' : 'text-gray-400'
            }`}>
              <Check className={`h-3 w-3 ${strength?.checks.uppercase ? 'text-green-500' : 'text-gray-300'}`} />
              <span>Заглавные буквы (A-Z)</span>
            </div>
            <div className={`flex items-center space-x-2 ${
              strength?.checks.number ? 'text-gray-600' : 'text-gray-400'
            }`}>
              <Check className={`h-3 w-3 ${strength?.checks.number ? 'text-green-500' : 'text-gray-300'}`} />
              <span>Цифры (0-9)</span>
            </div>
            <div className={`flex items-center space-x-2 ${
              strength?.checks.special ? 'text-gray-600' : 'text-gray-400'
            }`}>
              <Check className={`h-3 w-3 ${strength?.checks.special ? 'text-green-500' : 'text-gray-300'}`} />
              <span>Специальные символы</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PasswordInput;
