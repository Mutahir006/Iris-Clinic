import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, CheckCircle2 } from 'lucide-react';

export default function About() {
  const { t, language } = useLanguage();

  return (
    <section id="about" className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=1000" 
                alt="Clinic Interior" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className={`absolute -bottom-8 ${language === 'ar' ? '-left-8' : '-right-8'} glass p-6 rounded-2xl max-w-xs`}
            >
              <div className="flex items-start gap-4">
                <div className="mt-1 text-primary">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Location</h4>
                  <p className="text-gray-600 text-sm">{t('contact.address')}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              {t('about.title')}
            </h2>
            <div className="w-20 h-1 bg-primary rounded-full mb-8" />
            
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              {t('about.desc')}
            </p>

            <div className="space-y-4">
              {[t('stat.specialists'), t('stat.equipment'), t('stat.care')].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="text-primary flex-shrink-0" size={24} />
                  <span className="text-gray-800 font-medium text-lg">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a href="#doctors" className="inline-block border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-full font-medium transition-colors">
                {t('nav.doctors')}
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
