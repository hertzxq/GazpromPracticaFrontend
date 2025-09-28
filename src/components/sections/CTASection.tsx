import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, Mail, MessageCircle } from 'lucide-react';

const CTASection: React.FC = () => {
  const contactMethods = [
    {
      icon: Phone,
      title: 'Позвонить',
      description: '+7 (495) 123-45-67',
      action: 'Позвонить сейчас',
      href: 'tel:+74951234567'
    },
    {
      icon: Mail,
      title: 'Написать',
      description: 'info@gazprom-practica.ru',
      action: 'Отправить email',
      href: 'mailto:info@gazprom-practica.ru'
    },
    {
      icon: MessageCircle,
      title: 'Чат',
      description: 'Онлайн консультация',
      action: 'Начать чат',
      href: '#'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gazprom-600 to-blue-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            Готовы начать проект?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-blue-100 max-w-3xl mx-auto mb-8"
          >
            Свяжитесь с нами сегодня и получите бесплатную консультацию 
            по вашему проекту. Мы поможем воплотить ваши идеи в жизнь.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white/10 backdrop-blur-sm rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold mb-6">
              Быстрая заявка
            </h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Ваше имя"
                  className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
              </div>
              <input
                type="tel"
                placeholder="Телефон"
                className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <textarea
                placeholder="Расскажите о вашем проекте"
                rows={4}
                className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 resize-none"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-white text-gazprom-600 font-semibold py-4 rounded-lg hover:bg-gray-100 transition-colors duration-200 flex items-center justify-center"
              >
                Отправить заявку
                <ArrowRight className="h-5 w-5 ml-2" />
              </motion.button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold mb-8">
              Или свяжитесь с нами напрямую
            </h3>
            
            {contactMethods.map((method, index) => (
              <motion.a
                key={method.title}
                href={method.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="block bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-colors duration-200 group"
              >
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mr-4 group-hover:bg-white/30 transition-colors duration-200">
                    <method.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold mb-1">
                      {method.title}
                    </h4>
                    <p className="text-blue-100 mb-2">
                      {method.description}
                    </p>
                    <span className="text-sm text-white/70 group-hover:text-white transition-colors duration-200">
                      {method.action} →
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white/5 rounded-xl p-6 mt-8"
            >
              <h4 className="text-lg font-semibold mb-3">
                Бесплатная консультация
              </h4>
              <p className="text-blue-100 text-sm leading-relaxed">
                Первая консультация по вашему проекту абсолютно бесплатна. 
                Мы обсудим ваши потребности и предложим оптимальное решение.
              </p>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">24/7</div>
              <div className="text-blue-100">Поддержка</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">100%</div>
              <div className="text-blue-100">Конфиденциальность</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">Бесплатно</div>
              <div className="text-blue-100">Первая консультация</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
