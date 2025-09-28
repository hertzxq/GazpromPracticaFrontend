import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code, 
  BarChart3, 
  Users, 
  Shield, 
  Smartphone, 
  Cloud,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

const ServicesPage: React.FC = () => {
  const services = [
    {
      icon: Code,
      title: 'Веб-разработка',
      description: 'Создаем современные веб-приложения с использованием передовых технологий',
      features: ['React/Next.js', 'TypeScript', 'Node.js', 'MongoDB/PostgreSQL'],
      price: 'от 150 000 ₽'
    },
    {
      icon: Smartphone,
      title: 'Мобильная разработка',
      description: 'Разрабатываем нативные и кроссплатформенные мобильные приложения',
      features: ['React Native', 'Flutter', 'iOS/Android', 'PWA'],
      price: 'от 200 000 ₽'
    },
    {
      icon: BarChart3,
      title: 'Аналитика данных',
      description: 'Помогаем принимать решения на основе анализа больших данных',
      features: ['Python/R', 'Machine Learning', 'BI системы', 'Дашборды'],
      price: 'от 100 000 ₽'
    },
    {
      icon: Cloud,
      title: 'Облачные решения',
      description: 'Настраиваем и оптимизируем облачную инфраструктуру',
      features: ['AWS/Azure', 'Docker/Kubernetes', 'CI/CD', 'Мониторинг'],
      price: 'от 80 000 ₽'
    },
    {
      icon: Users,
      title: 'Консалтинг',
      description: 'Консультируем по вопросам цифровой трансформации',
      features: ['Стратегия', 'Архитектура', 'Процессы', 'Обучение'],
      price: 'от 50 000 ₽'
    },
    {
      icon: Shield,
      title: 'Кибербезопасность',
      description: 'Обеспечиваем защиту ваших данных и систем',
      features: ['Аудит безопасности', 'Пентестинг', 'Compliance', 'Обучение'],
      price: 'от 120 000 ₽'
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Консультация',
      description: 'Обсуждаем ваши потребности и цели проекта'
    },
    {
      step: '02',
      title: 'Планирование',
      description: 'Создаем детальный план и техническое задание'
    },
    {
      step: '03',
      title: 'Разработка',
      description: 'Реализуем решение с регулярными демо и отчетами'
    },
    {
      step: '04',
      title: 'Запуск',
      description: 'Развертываем решение и обеспечиваем поддержку'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="gradient-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Наши <span className="text-gradient">услуги</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Полный спектр IT-услуг для развития вашего бизнеса
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card hover:shadow-xl transition-shadow duration-300 group"
              >
                <div className="w-12 h-12 bg-gazprom-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-gazprom-200 transition-colors duration-300">
                  <service.icon className="h-6 w-6 text-gazprom-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="h-4 w-4 text-gazprom-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-gazprom-600">
                    {service.price}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center text-gazprom-600 hover:text-gazprom-700 font-medium"
                  >
                    Подробнее
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Как мы работаем
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Простой и понятный процесс от идеи до реализации
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gazprom-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Готовы начать проект?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Свяжитесь с нами для обсуждения ваших потребностей и получения 
              персонального предложения
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-lg px-8 py-3"
              >
                Обсудить проект
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary text-lg px-8 py-3"
              >
                Скачать презентацию
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
