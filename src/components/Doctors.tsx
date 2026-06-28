import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Calendar } from 'lucide-react';

export default function Doctors() {
  const { t } = useLanguage();

  const doctors = [
    {
      name: 'doctors.dr_alberto',
      title: 'doctors.dr_alberto_title',
      exp: 'doctors.years',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=600',
    },
    {
      name: 'doctors.dr_placeholder1',
      title: 'doctors.dr_placeholder1_title',
      exp: 'doctors.years_15',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600',
    },
    {
      name: 'doctors.dr_placeholder2',
      title: 'doctors.dr_placeholder2_title',
      exp: 'doctors.years_10',
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600',
    }
  ];

  return (
    <section id="doctors" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4"
          >
            {t('doctors.title')}
          </motion.h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {doctors.map((doc, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-gray-50 rounded-[2rem] overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              <div className="aspect-[4/5] overflow-hidden relative">
                <img 
                  src={doc.image} 
                  alt={t(doc.name)} 
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="p-8 bg-white relative -mt-8 mx-4 mb-4 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-1">
                  {t(doc.name)}
                </h3>
                <p className="text-primary font-medium mb-4">
                  {t(doc.title)}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <span className="text-xs text-gray-500 uppercase tracking-wider block mb-1">{t('doctors.experience')}</span>
                    <span className="text-gray-900 font-bold">{t(doc.exp)}</span>
                  </div>
                  <a 
                    href="#book"
                    className="w-12 h-12 rounded-full bg-primary-light text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                  >
                    <Calendar size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
