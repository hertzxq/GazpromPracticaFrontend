import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, CheckCircle } from 'lucide-react';

const HeroSection: React.FC = () => {
  const features = [
    'Современные технологии',
    'Опытная команда',
    'Быстрая разработка',
    '24/7 поддержка'
  ];

  return (
    <section className="gradient-bg min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6"
            >
              Создаем{' '}
              <span className="text-gradient">
                цифровые решения
              </span>{' '}
              для вашего бизнеса
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0"
            >
              Разрабатываем веб-приложения, мобильные решения и облачную инфраструктуру 
              с использованием передовых технологий и лучших практик.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-2 gap-4 mb-8 max-w-md mx-auto lg:mx-0"
            >
              {features.map((feature, index) => (
                <div key={feature} className="flex items-center text-gray-700">
                  <CheckCircle className="h-5 w-5 text-gazprom-500 mr-2 flex-shrink-0" />
                  <span className="text-sm font-medium">{feature}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-lg px-8 py-4 flex items-center justify-center group"
              >
                Начать проект
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary text-lg px-8 py-4 flex items-center justify-center group"
              >
                <Play className="h-5 w-5 mr-2" />
                Смотреть демо
              </motion.button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <motion.div
              initial={{ scale: 0.9, rotateY: -10 }}
              animate={{ scale: 1, rotateY: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="bg-white rounded-2xl shadow-2xl p-8 relative z-10"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="text-sm text-gray-500">Газпром Практика</div>
                </div>

                <div className="space-y-4">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  
                  <div className="grid grid-cols-3 gap-4 mt-6">
                    <div className="space-y-2">
                      <div className="h-3 bg-gazprom-200 rounded w-full"></div>
                      <div className="h-3 bg-gazprom-100 rounded w-2/3"></div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-3 bg-blue-200 rounded w-full"></div>
                      <div className="h-3 bg-blue-100 rounded w-3/4"></div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-3 bg-green-200 rounded w-full"></div>
                      <div className="h-3 bg-green-100 rounded w-1/2"></div>
                    </div>
                  </div>

                  <div className="flex space-x-2 mt-6">
                    <div className="h-8 bg-gazprom-500 rounded w-20"></div>
                    <div className="h-8 bg-gray-200 rounded w-16"></div>
                    <div className="h-8 bg-gray-200 rounded w-12"></div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="absolute -top-4 -right-4 bg-gazprom-500 text-white p-4 rounded-xl shadow-lg"
            >
              <div className="text-center">
                <div className="text-2xl font-bold">100+</div>
                <div className="text-sm">Проектов</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="absolute -bottom-4 -left-4 bg-white p-4 rounded-xl shadow-lg border border-gray-200"
            >
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-600">Онлайн</span>
              </div>
            </motion.div>

            <div className="absolute top-1/2 -left-8 w-16 h-16 bg-gazprom-100 rounded-full opacity-50"></div>
            <div className="absolute top-1/4 -right-8 w-12 h-12 bg-blue-100 rounded-full opacity-50"></div>
            <div className="absolute bottom-1/4 -left-4 w-8 h-8 bg-green-100 rounded-full opacity-50"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
