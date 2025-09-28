import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Shield } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    system: [
      { name: 'Дашборд', href: '/dashboard' },
      { name: 'Каталог СИЗ', href: '/catalog' },
      { name: 'Выдача СИЗ', href: '/issuance' },
      { name: 'Сотрудники', href: '/employees' },
    ],
    reports: [
      { name: 'Отчеты', href: '/reports' },
      { name: 'Аналитика', href: '/reports' },
      { name: 'Экспорт данных', href: '/reports' },
      { name: 'Статистика', href: '/reports' },
    ],
    support: [
      { name: 'Документация', href: '/docs' },
      { name: 'Помощь', href: '/help' },
      { name: 'FAQ', href: '/faq' },
      { name: 'Поддержка', href: '/support' },
    ],
    settings: [
      { name: 'Настройки', href: '/settings' },
      { name: 'Профиль', href: '/settings' },
      { name: 'Безопасность', href: '/settings' },
      { name: 'Уведомления', href: '/settings' },
    ],
  };

  const socialLinks = [
    { name: 'LinkedIn', icon: Linkedin, href: '#' },
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'Facebook', icon: Facebook, href: '#' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <motion.div 
              className="flex items-center mb-4"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <span className="ml-3 text-xl font-bold">
                СИЗ-Контроль
              </span>
            </motion.div>
            <p className="text-gray-300 mb-6 max-w-md">
              Система управления средствами индивидуальной защиты. 
              Автоматизация учета, выдачи и мониторинга СИЗ для обеспечения безопасности сотрудников.
            </p>
            <div className="space-y-3">
              <div className="flex items-center text-gray-300">
                <Mail className="h-5 w-5 mr-3 text-gazprom-400" />
                <span>info@gazprom-practica.ru</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Phone className="h-5 w-5 mr-3 text-gazprom-400" />
                <span>+7 (495) 123-45-67</span>
              </div>
              <div className="flex items-center text-gray-300">
                <MapPin className="h-5 w-5 mr-3 text-gazprom-400" />
                <span>Москва, ул. Примерная, 123</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Система</h3>
            <ul className="space-y-2">
              {footerLinks.system.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Отчеты</h3>
            <ul className="space-y-2">
              {footerLinks.reports.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Поддержка</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-6 mb-4 md:mb-0">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  className="text-gray-400 hover:text-gazprom-400 transition-colors duration-200"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon className="h-6 w-6" />
                  <span className="sr-only">{social.name}</span>
                </motion.a>
              ))}
            </div>
            
            <div className="text-gray-400 text-sm">
              © {currentYear} СИЗ-Контроль. Все права защищены.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
