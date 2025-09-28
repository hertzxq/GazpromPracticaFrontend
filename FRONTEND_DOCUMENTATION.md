# 📚 Документация фронтенда СИЗ-Контроль

## 🏗️ Обзор проекта

**СИЗ-Контроль** - это современное веб-приложение для управления средствами индивидуальной защиты (СИЗ) в компании Газпром. Система обеспечивает автоматизацию учета, выдачи и мониторинга СИЗ для обеспечения безопасности сотрудников.

### 🎯 Основные функции
- **Каталог СИЗ** - управление номенклатурой средств защиты
- **Выдача СИЗ** - процесс выдачи средств сотрудникам
- **Сотрудники** - управление персоналом и их СИЗ
- **Отчеты** - аналитика и формирование отчетов
- **Настройки** - конфигурация системы

---

## 🛠️ Технологический стек

### Основные технологии
- **React 18.2.0** - UI библиотека
- **TypeScript 4.9.0** - типизация
- **React Router DOM 6.8.0** - маршрутизация
- **Framer Motion 10.0.0** - анимации
- **Lucide React 0.263.0** - иконки

### Стилизация
- **Tailwind CSS 3.3.0** - utility-first CSS фреймворк
- **PostCSS 8.4.0** - обработка CSS
- **Autoprefixer 10.4.0** - автопрефиксы

### Сборка и разработка
- **Create React App** - основа проекта
- **React Scripts 5.0.1** - скрипты сборки
- **Web Vitals 3.0.0** - метрики производительности

---

## 📁 Структура проекта

```
src/
├── components/           # Переиспользуемые компоненты
│   ├── Header.tsx       # Шапка сайта с навигацией
│   ├── Footer.tsx        # Подвал сайта
│   └── sections/        # Секции для главной страницы
│       ├── HeroSection.tsx
│       ├── FeaturesSection.tsx
│       ├── StatsSection.tsx
│       ├── TestimonialsSection.tsx
│       └── CTASection.tsx
├── pages/               # Страницы приложения
│   ├── HomePage.tsx     # Главная страница (дашборд)
│   ├── CatalogPage.tsx  # Каталог СИЗ
│   ├── IssuancePage.tsx # Выдача СИЗ
│   ├── EmployeesPage.tsx # Сотрудники
│   ├── ReportsPage.tsx  # Отчеты
│   ├── SettingsPage.tsx # Настройки
│   └── LoginPage.tsx    # Авторизация
├── hooks/               # Пользовательские хуки
├── utils/               # Утилиты и хелперы
├── styles/              # Дополнительные стили
├── assets/              # Статические ресурсы
├── App.tsx              # Главный компонент
└── index.tsx            # Точка входа
```

---

## 🗂️ Детальное описание компонентов

### 🧩 Компоненты (`/src/components/`)

#### Header.tsx
**Назначение:** Навигационная шапка сайта
**Функции:**
- Адаптивное меню (десктоп/мобильное)
- Индикация активной страницы
- Пользовательское меню с выпадающим списком
- Логотип с анимацией

**Состояние:**
```typescript
const [isMenuOpen, setIsMenuOpen] = useState(false);
const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
```

**Навигация:**
```typescript
const navigation = [
  { name: 'Дашборд', href: '/dashboard' },
  { name: 'Каталог СИЗ', href: '/catalog' },
  { name: 'Выдача СИЗ', href: '/issuance' },
  { name: 'Сотрудники', href: '/employees' },
  { name: 'Отчеты', href: '/reports' },
];
```

#### Footer.tsx
**Назначение:** Подвал сайта с ссылками и контактами
**Содержит:**
- Логотип и описание системы
- Ссылки по категориям (Система, Отчеты, Поддержка, Настройки)
- Контактную информацию
- Социальные сети
- Копирайт

### 📄 Страницы (`/src/pages/`)

#### HomePage.tsx
**Назначение:** Главная страница (дашборд)
**Содержит:**
- Статистические карточки
- Секции с информацией о системе
- Быстрые действия
- Анимированные элементы

#### CatalogPage.tsx
**Назначение:** Управление каталогом СИЗ
**Функции:**
- Поиск по названию и артикулу
- Фильтрация по категориям и статусам
- Таблица с данными СИЗ
- Пагинация
- Кнопки действий (просмотр, редактирование, удаление)

**Данные СИЗ:**
```typescript
const sizItems = [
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
  // ... другие элементы
];
```

**Фильтрация:**
```typescript
const filteredItems = sizItems.filter(item => {
  const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       item.sku.toLowerCase().includes(searchTerm.toLowerCase());
  const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
  const matchesStatus = selectedStatus === 'all' || item.status === selectedStatus;
  return matchesSearch && matchesCategory && matchesStatus;
});
```

#### EmployeesPage.tsx
**Назначение:** Управление сотрудниками
**Функции:**
- Поиск по имени, должности, email
- Фильтрация по отделам и статусам
- Статистические карточки
- Таблица сотрудников
- Модальное окно добавления сотрудника

**Валидация формы добавления:**
```typescript
// Валидация имени
const validateName = (name: string) => {
  if (!name.trim()) return 'ФИО обязательно для заполнения';
  if (name.trim().length < 5) return 'ФИО должно содержать минимум 5 символов';
  if (name.trim().length > 100) return 'ФИО не должно превышать 100 символов';
  if (!/^[а-яё\s-]+$/i.test(name.trim())) return 'ФИО должно содержать только буквы, пробелы и дефисы';
  const nameParts = name.trim().split(/\s+/);
  if (nameParts.length < 2) return 'Введите фамилию и имя (минимум 2 слова)';
  return '';
};
```

**Маска телефона:**
```typescript
const formatPhone = (value: string) => {
  const numbers = value.replace(/\D/g, '');
  if (numbers.length === 0) return '';
  if (numbers.length <= 1) return `+7`;
  if (numbers.length <= 4) return `+7 (${numbers.slice(1)}`;
  if (numbers.length <= 7) return `+7 (${numbers.slice(1, 4)}) ${numbers.slice(4)}`;
  if (numbers.length <= 9) return `+7 (${numbers.slice(1, 4)}) ${numbers.slice(4, 7)}-${numbers.slice(7)}`;
  return `+7 (${numbers.slice(1, 4)}) ${numbers.slice(4, 7)}-${numbers.slice(7, 9)}-${numbers.slice(9, 11)}`;
};
```

#### ReportsPage.tsx
**Назначение:** Отчеты и аналитика
**Функции:**
- Выбор типа отчета
- Фильтрация по периоду
- Расширенные фильтры (отдел, статус)
- Статистические карточки
- Графики и диаграммы (заглушки)

**Типы отчетов:**
```typescript
const reportTypes = [
  { id: 'overview', name: 'Общий обзор', icon: BarChart3, color: 'blue' },
  { id: 'issuance', name: 'Выдача СИЗ', icon: Package, color: 'green' },
  { id: 'expiry', name: 'Истечение сроков', icon: AlertTriangle, color: 'orange' },
  { id: 'employees', name: 'По сотрудникам', icon: Users, color: 'purple' },
  { id: 'inventory', name: 'Остатки', icon: FileText, color: 'indigo' }
];
```

---

## 🗄️ Управление данными

### 📊 Текущее состояние данных
**Важно:** В текущей версии все данные хранятся в локальном состоянии компонентов (useState). Это означает, что данные не сохраняются между сессиями.

### 📍 Где хранятся данные

#### CatalogPage.tsx
```typescript
// Массив СИЗ (статичные данные)
const sizItems = [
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
  }
  // ... другие элементы
];

// Состояние фильтров
const [searchTerm, setSearchTerm] = useState('');
const [selectedCategory, setSelectedCategory] = useState('all');
const [selectedStatus, setSelectedStatus] = useState('all');
```

#### EmployeesPage.tsx
```typescript
// Массив сотрудников (статичные данные)
const employees = [
  {
    id: 1,
    name: 'Иванов Иван Иванович',
    email: 'ivanov@company.ru',
    phone: '+7 (999) 123-45-67',
    department: 'production',
    position: 'Слесарь',
    hireDate: '2020-03-15',
    sizCount: 5,
    lastIssuance: '2024-01-10',
    status: 'active'
  }
  // ... другие сотрудники
];

// Состояние формы добавления
const [newEmployee, setNewEmployee] = useState({
  name: '',
  email: '',
  phone: '',
  department: 'production',
  position: '',
  hireDate: ''
});
```

### 🔄 Планируемая интеграция с бэкендом

Для полноценной работы системы необходимо добавить:

1. **API клиент** (Axios/Fetch)
2. **Состояние приложения** (Redux/Zustand)
3. **Кэширование данных**
4. **Обработка ошибок**

**Пример структуры API:**
```typescript
// API endpoints
const API_BASE = 'https://api.siz-control.ru';

// СИЗ
GET    /api/siz              // Получить список СИЗ
POST   /api/siz              // Создать СИЗ
PUT    /api/siz/:id          // Обновить СИЗ
DELETE /api/siz/:id          // Удалить СИЗ

// Сотрудники
GET    /api/employees        // Получить список сотрудников
POST   /api/employees        // Создать сотрудника
PUT    /api/employees/:id    // Обновить сотрудника
DELETE /api/employees/:id     // Удалить сотрудника

// Отчеты
GET    /api/reports/overview // Общий обзор
GET    /api/reports/issuance // Отчет по выдаче
GET    /api/reports/expiry   // Отчет по истечению сроков
```

---

## 🎨 Стилизация и дизайн

### 🎯 Дизайн-система
- **Цветовая палитра:** Синие оттенки (blue-500, blue-600, blue-700)
- **Типографика:** Системные шрифты с градацией размеров
- **Отступы:** Консистентная система spacing (4, 6, 8, 12, 16px)
- **Скругления:** border-radius: 8px, 12px, 16px
- **Тени:** shadow-lg, shadow-xl для карточек

### 🎭 Анимации
Используется **Framer Motion** для:
- Плавных переходов между страницами
- Анимации появления элементов
- Hover эффектов
- Модальных окон

**Пример анимации:**
```typescript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  className="bg-white rounded-xl shadow-lg p-6"
>
  {/* Контент */}
</motion.div>
```

### 📱 Адаптивность
- **Mobile First** подход
- **Breakpoints:** sm (640px), md (768px), lg (1024px), xl (1280px)
- **Grid система:** CSS Grid и Flexbox
- **Адаптивная навигация** с мобильным меню

---

## 🚀 Запуск и разработка

### 📦 Установка зависимостей
```bash
npm install
```

### 🏃‍♂️ Запуск в режиме разработки
```bash
npm start
```
Приложение будет доступно по адресу: `http://localhost:3000`

### 🏗️ Сборка для продакшена
```bash
npm run build
```

### 🧪 Запуск тестов
```bash
npm test
```

### 📁 Структура сборки
```
build/
├── static/
│   ├── css/
│   ├── js/
│   └── media/
├── index.html
└── manifest.json
```

---

## 🔧 Конфигурация

### ⚙️ Tailwind CSS
Файл: `tailwind.config.js`
```javascript
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'gazprom': {
          400: '#00a651',
          500: '#009640',
          600: '#008530',
        }
      }
    },
  },
  plugins: [],
}
```

### 📝 TypeScript
Файл: `tsconfig.json`
- Строгая типизация
- Поддержка JSX
- Совместимость с React

### 🎨 PostCSS
Файл: `postcss.config.js`
- Автопрефиксы для браузеров
- Обработка Tailwind CSS

---

## 🐛 Отладка и разработка

### 🔍 Инструменты разработки
- **React Developer Tools** - для отладки компонентов
- **Redux DevTools** - для управления состоянием (планируется)
- **Network Tab** - для мониторинга запросов
- **Console** - для логирования

### 📊 Производительность
- **Web Vitals** - метрики производительности
- **Lazy Loading** - для оптимизации загрузки
- **Code Splitting** - разделение кода по страницам

### 🧪 Тестирование
- **Jest** - фреймворк для тестирования
- **React Testing Library** - тестирование компонентов
- **Coverage** - покрытие тестами

---

## 🚧 Планы развития

### 🔮 Ближайшие задачи
1. **Интеграция с бэкендом** - подключение API
2. **Управление состоянием** - Redux/Zustand
3. **Аутентификация** - система входа
4. **Уведомления** - toast сообщения
5. **Экспорт данных** - PDF, Excel

### 🎯 Долгосрочные цели
1. **PWA** - Progressive Web App
2. **Офлайн режим** - работа без интернета
3. **Мобильное приложение** - React Native
4. **Интеграции** - внешние системы
5. **Аналитика** - детальная статистика

---

## 📞 Поддержка и контакты

### 👥 Команда разработки
- **Frontend Developer** - разработка интерфейса
- **UI/UX Designer** - дизайн системы
- **Backend Developer** - API и база данных
- **DevOps Engineer** - инфраструктура

### 📧 Контакты
- **Email:** info@gazprom-practica.ru
- **Телефон:** +7 (495) 123-45-67
- **Адрес:** Москва, ул. Примерная, 123

### 📚 Дополнительные ресурсы
- **Документация API** - `/docs/api`
- **Руководство пользователя** - `/docs/user-guide`
- **FAQ** - `/docs/faq`
- **Техническая поддержка** - `/support`

---

## 📋 Чек-лист для разработчиков

### ✅ Перед началом работы
- [ ] Установить Node.js (v16+)
- [ ] Клонировать репозиторий
- [ ] Установить зависимости (`npm install`)
- [ ] Запустить проект (`npm start`)

### ✅ При разработке
- [ ] Следовать TypeScript конвенциям
- [ ] Использовать Tailwind CSS для стилей
- [ ] Добавлять анимации с Framer Motion
- [ ] Тестировать на разных устройствах
- [ ] Проверять производительность

### ✅ Перед коммитом
- [ ] Проверить линтер (`npm run lint`)
- [ ] Запустить тесты (`npm test`)
- [ ] Проверить сборку (`npm run build`)
- [ ] Обновить документацию

---

*Документация обновлена: $(date)*
*Версия: 1.0.0*
