import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Smile, Sparkles, Droplets, Syringe, Scissors, Activity, HeartPulse } from 'lucide-react';

export default function Services() {
  const { t } = useLanguage();

  const services = [
    { icon: <Smile size={32} />, title: 'services.dental', desc: 'services.cosmetic_dental' },
    { icon: <Sparkles size={32} />, title: 'services.whitening', desc: 'services.implants' },
    { icon: <Activity size={32} />, title: 'services.orthodontics', desc: 'services.dental' },
    { icon: <Droplets size={32} />, title: 'services.skincare', desc: 'services.derma' },
    { icon: <Scissors size={32} />, title: 'services.hair', desc: 'services.laser' },
    { icon: <HeartPulse size={32} />, title: 'services.body', desc: 'services.facelift' },
    { icon: <Syringe size={32} />, title: 'services.plastic', desc: 'services.fillers' },
    { icon: <Sparkles size={32} />, title: 'services.rejuvenation', desc: 'services.derma' },
  ];

  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4"
          >
            {t('services.title')}
          </motion.h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary-light text-primary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">
                {t(service.title)}
              </h3>
              <p className="text-gray-500 font-medium">
                {t(service.desc)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
