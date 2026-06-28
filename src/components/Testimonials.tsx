import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const { t } = useLanguage();

  const reviews = [
    { name: 'Sarah A.', text: 'The best dental experience I have ever had. The staff is professional and the clinic feels like a luxury hotel.', rating: 5 },
    { name: 'Mohammed K.', text: 'Dr. Alberto is a true artist. Very happy with my results. Highly recommend IRIS to everyone.', rating: 5 },
    { name: 'Fatima M.', text: 'Spotless clinic, amazing equipment, and very caring doctors. Will definitely come back.', rating: 5 },
  ];

  return (
    <section className="py-24 bg-primary-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4"
          >
            {t('test.title')}
          </motion.h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-xl relative"
            >
              <Quote size={40} className="text-primary/20 absolute top-6 right-6" />
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={20} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic text-lg line-clamp-4">
                "{review.text}"
              </p>
              <h4 className="font-bold text-gray-900">{review.name}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
