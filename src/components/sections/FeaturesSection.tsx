import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code, 
  Smartphone, 
  BarChart3, 
  Cloud, 
  Shield, 
  Zap,
  Users,
  Award
} from 'lucide-react';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: Code,
      title: 'Современная разработка',
      description: 'Используем последние технологии и фреймворки для создания быстрых и масштабируемых приложений',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Smartphone,
      title: 'Мобильные решения',
      description: 'Разрабатываем нативные и кроссплатформенные приложения для iOS и Android',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: BarChart3,
      title: 'Аналитика данных',
      description: 'Помогаем принимать решения на основе анализа больших данных и машинного обучения',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Cloud,
      title: 'Облачные технологии',
      description: 'Настраиваем и оптимизируем облачную инфраструктуру для максимальной производительности',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Shield,
      title: 'Безопасность',
      description: 'Обеспечиваем защиту данных и систем с помощью современных методов кибербезопасности',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: Zap,
      title: 'Высокая производительность',
      description: 'Оптимизируем код и инфраструктуру для достижения максимальной скорости работы',
      color: 'from-yellow-500 to-yellow-600'
    }
  ];

  const stats = [
    {
      icon: Users,
      value: '50+',
      label: 'Довольных клиентов',
      color: 'text-gazprom-600'
    },
    {
      icon: Code,
      value: '100+',
      label: 'Завершенных проектов',
      color: 'text-blue-600'
    },
    {
      icon: Award,
      value: '5+',
      label: 'Лет опыта',
      color: 'text-green-600'
    },
    {
      icon: Zap,
      value: '99%',
      label: 'Время работы',
      color: 'text-purple-600'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Почему выбирают нас
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Мы предлагаем полный спектр IT-услуг с фокусом на качество, 
            инновации и долгосрочное партнерство
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="card hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2">
                <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-gazprom-600 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-gazprom-50 to-blue-50 rounded-2xl p-8 md:p-12"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Наши достижения в цифрах
            </h3>
            <p className="text-lg text-gray-600">
              Результаты, которыми мы гордимся
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className={`w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
                <div className={`text-3xl md:text-4xl font-bold ${stat.color} mb-2`}>
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
