# 🛡️ СИЗ-Контроль

Современная система управления средствами индивидуальной защиты (СИЗ) для предприятий Газпрома.

## 🚀 Возможности

- **📊 Dashboard** - Обзор ключевых показателей системы
- **📦 Каталог СИЗ** - Управление номенклатурой средств защиты
- **📋 Выдача СИЗ** - Учет выдачи средств защиты сотрудникам
- **📈 Отчеты** - Аналитика и формирование отчетов
- **👥 Управление сотрудниками** - База данных персонала

## 🛠️ Технологии

- **Frontend**: React 18 + TypeScript
- **Стилизация**: Tailwind CSS
- **Анимации**: Framer Motion
- **Иконки**: Lucide React
- **Сборка**: Vite

## 📦 Установка

```bash
# Клонирование репозитория
git clone <repository-url>
cd GazpromPracticaFrontend

# Установка зависимостей
npm install

# Запуск в режиме разработки
npm run dev

# Сборка для продакшена
npm run build
```

## 🏗️ Структура проекта

```
src/
├── components/          # Переиспользуемые компоненты
│   ├── Header.tsx       # Навигация и шапка
│   ├── Footer.tsx       # Подвал сайта
│   ├── ProtectedRoute.tsx # Защищенные маршруты
│   └── sections/        # Секции главной страницы
├── pages/              # Страницы приложения
│   ├── DashboardPage.tsx    # Главная панель
│   ├── CatalogPage.tsx     # Каталог СИЗ
│   ├── IssuancePage.tsx    # Выдача СИЗ
│   ├── ReportsPage.tsx      # Отчеты
│   └── ...
├── hooks/              # Пользовательские хуки
│   └── useAuth.tsx     # Аутентификация
├── utils/              # Утилиты
│   ├── api.ts          # API клиент
│   └── csv.ts          # Экспорт в CSV
└── index.tsx           # Точка входа
```

## 🔐 Аутентификация

Система использует JWT токены для аутентификации:

- **Логин**: `/login`
- **Регистрация**: `/register`
- **Восстановление пароля**: `/forgot-password`

## 📊 API Endpoints

### Dashboard
- `GET /dashboard/get_catalog_data` - Общее количество товаров
- `GET /dashboard/get_catalog_data_status` - Товары в наличии
- `GET /dashboard/get_users_data` - Количество сотрудников
- `GET /dashboard/get_issuance_data` - Количество выданных СИЗ

### Каталог СИЗ
- `GET /catalog/get_catalog_data` - Список товаров
- `POST /catalog/add_catalog_data` - Добавление товара
- `PUT /catalog/update_catalog_data/{id}` - Обновление товара
- `DELETE /catalog/delete_catalog_data/{id}` - Удаление товара

### Выдача СИЗ
- `GET /issuance/get_issuance` - История выдач
- `POST /issuance/add_issuance` - Создание выдачи

## 🎨 Дизайн

- **Цветовая схема**: Синий (основной), зеленый (успех), красный (ошибка)
- **Типографика**: Inter font family
- **Анимации**: Плавные переходы с Framer Motion
- **Адаптивность**: Mobile-first подход

## 📱 Адаптивность

- **Desktop**: Полная функциональность
- **Tablet**: Адаптированная навигация
- **Mobile**: Мобильное меню и оптимизированные формы

## 🚀 Развертывание

```bash
# Сборка проекта
npm run build

# Предварительный просмотр сборки
npm run preview

# Анализ размера бандла
npm run build -- --analyze
```

## 🔧 Разработка

```bash
# Запуск в режиме разработки
npm run dev

# Проверка типов TypeScript
npm run type-check

# Линтинг кода
npm run lint

# Исправление ошибок линтера
npm run lint:fix
```

## 📈 Производительность

- **Lazy Loading** - Ленивая загрузка компонентов
- **Code Splitting** - Разделение кода по маршрутам
- **Tree Shaking** - Удаление неиспользуемого кода
- **Bundle Optimization** - Оптимизация размера бандла

## 🛡️ Безопасность

- **JWT токены** - Безопасная аутентификация
- **Protected Routes** - Защищенные маршруты
- **Input Validation** - Валидация пользовательского ввода
- **XSS Protection** - Защита от межсайтового скриптинга

## 📄 Лицензия

Проект разработан для Газпрома. Все права защищены.

## 👥 Команда

- **Frontend Developer** - React/TypeScript разработка
- **UI/UX Designer** - Дизайн интерфейса
- **Backend Developer** - API интеграция

---

**СИЗ-Контроль** - Надежное решение для управления средствами индивидуальной защиты 🛡️