import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Code, Award } from 'lucide-react';

const StatsSection: React.FC = () => {
  const stats = [
    {
      icon: TrendingUp,
      value: '150%',
      label: 'Рост эффективности',
      description: 'Средний прирост производительности наших клиентов',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Users,
      value: '50+',
      label: 'Активных клиентов',
      description: 'Компании, которые доверяют нам свои проекты',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Code,
      value: '500K+',
      label: 'Строк кода',
      description: 'Качественный код, написанный нашей командой',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Award,
      value: '98%',
      label: 'Удовлетворенность',
      description: 'Клиентов рекомендуют нас своим партнерам',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Результаты нашей работы
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Цифры, которые говорят сами за себя
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center group"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gray-800 rounded-2xl p-8 hover:bg-gray-700 transition-colors duration-300"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                
                <motion.div
                  initial={{ scale: 0.8 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                  className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}
                >
                  {stat.value}
                </motion.div>
                
                <h3 className="text-xl font-semibold mb-2">
                  {stat.label}
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed">
                  {stat.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-gazprom-600 to-blue-600 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Готовы стать частью нашей истории успеха?
            </h3>
            <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
              Присоединяйтесь к растущему числу компаний, которые уже 
              доверяют нам свои проекты и получают отличные результаты.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-gazprom-600 font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              Обсудить ваш проект
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;
