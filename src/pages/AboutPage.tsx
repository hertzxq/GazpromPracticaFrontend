import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Award, Lightbulb, CheckCircle } from 'lucide-react';

const AboutPage: React.FC = () => {
  const values = [
    {
      icon: Target,
      title: 'Инновации',
      description: 'Мы постоянно ищем новые способы решения задач и улучшения процессов.'
    },
    {
      icon: Users,
      title: 'Команда',
      description: 'Наша команда состоит из опытных профессионалов с глубокими знаниями.'
    },
    {
      icon: Award,
      title: 'Качество',
      description: 'Мы стремимся к высочайшему качеству во всех наших проектах.'
    },
    {
      icon: Lightbulb,
      title: 'Креативность',
      description: 'Мы подходим к каждому проекту с творческим мышлением и свежими идеями.'
    }
  ];

  const team = [
    {
      name: 'Александр Петров',
      role: 'Генеральный директор',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      description: '15+ лет опыта в управлении IT-проектами'
    },
    {
      name: 'Мария Сидорова',
      role: 'Технический директор',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
      description: 'Эксперт в области современных технологий'
    },
    {
      name: 'Дмитрий Козлов',
      role: 'Ведущий разработчик',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      description: 'Специалист по архитектуре решений'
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
              О <span className="text-gradient">компании</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Мы создаем инновационные решения, которые помогают бизнесу расти 
              и развиваться в цифровом мире.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Наша история
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Газпром Практика была основана в 2020 году с целью создания 
                современных технологических решений для российского рынка. 
                За время работы мы успешно реализовали более 100 проектов 
                для клиентов различных отраслей.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Наша команда состоит из опытных специалистов, которые 
                постоянно совершенствуют свои навыки и следят за 
                последними тенденциями в области технологий.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center text-gazprom-600">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  <span className="font-medium">100+ проектов</span>
                </div>
                <div className="flex items-center text-gazprom-600">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  <span className="font-medium">50+ клиентов</span>
                </div>
                <div className="flex items-center text-gazprom-600">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  <span className="font-medium">4 года опыта</span>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-gazprom-500 to-gazprom-700 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Наша миссия</h3>
                <p className="text-lg mb-6">
                  Создавать технологические решения, которые делают 
                  бизнес более эффективным и конкурентоспособным.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    <span>Инновационные подходы</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    <span>Высокое качество</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    <span>Клиентоориентированность</span>
                  </div>
                </div>
              </div>
            </motion.div>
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
              Наши ценности
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Принципы, которыми мы руководствуемся в работе
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gazprom-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-gazprom-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Наша команда
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Познакомьтесь с людьми, которые создают наши решения
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <div className="aspect-square">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-gazprom-600 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600">
                    {member.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
