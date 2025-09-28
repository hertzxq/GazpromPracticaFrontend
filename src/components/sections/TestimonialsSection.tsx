import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      name: 'Александр Петров',
      role: 'CTO, ТехноКорп',
      company: 'ТехноКорп',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      content: 'Отличная команда! Создали для нас современное веб-приложение, которое значительно упростило работу с клиентами. Проект был сдан в срок и превзошел все ожидания.',
      rating: 5
    },
    {
      name: 'Мария Сидорова',
      role: 'Директор по IT, Инновации+',
      company: 'Инновации+',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
      content: 'Профессиональный подход и глубокое понимание бизнес-процессов. Результат превзошел все ожидания. Рекомендую как надежного партнера.',
      rating: 5
    },
    {
      name: 'Дмитрий Козлов',
      role: 'Основатель, СтартапХаб',
      company: 'СтартапХаб',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      content: 'Быстрая разработка MVP для нашего стартапа. Команда очень отзывчивая и всегда готова помочь с доработками. Отличное соотношение цена/качество.',
      rating: 5
    },
    {
      name: 'Елена Волкова',
      role: 'Руководитель проектов, МедиаГруп',
      company: 'МедиаГруп',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      content: 'Создали для нас систему аналитики, которая помогла увеличить конверсию на 40%. Очень довольны результатом и планируем дальнейшее сотрудничество.',
      rating: 5
    },
    {
      name: 'Сергей Морозов',
      role: 'IT-директор, ФинансТех',
      company: 'ФинансТех',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
      content: 'Сложный проект по интеграции с банковскими системами выполнен на высшем уровне. Команда показала глубокую экспертизу в области финтех.',
      rating: 5
    },
    {
      name: 'Анна Кузнецова',
      role: 'Маркетинг-директор, РетейлПро',
      company: 'РетейлПро',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face',
      content: 'Разработали мобильное приложение для нашей сети магазинов. Пользователи в восторге от удобства и функциональности. Продажи выросли на 25%.',
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Что говорят наши клиенты
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Отзывы реальных клиентов о нашей работе
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="card hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2 h-full">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                <div className="relative mb-6">
                  <Quote className="h-8 w-8 text-gazprom-200 absolute -top-2 -left-2" />
                  <p className="text-gray-700 leading-relaxed pl-6">
                    "{testimonial.content}"
                  </p>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-4 flex-shrink-0">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gazprom-600 font-medium">
                      {testimonial.role}
                    </p>
                    <p className="text-sm text-gray-500">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Средняя оценка наших клиентов
            </h3>
            <div className="flex items-center justify-center mb-6">
              <div className="text-6xl font-bold text-gazprom-600 mr-4">4.9</div>
              <div className="text-left">
                <div className="flex items-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600">на основе 50+ отзывов</p>
              </div>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Мы гордимся тем, что наши клиенты довольны результатами нашей работы 
              и рекомендуют нас своим партнерам.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
