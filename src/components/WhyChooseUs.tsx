import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { ShieldCheck, Stethoscope, Sparkles, Building2, MapPin, Users } from 'lucide-react';

export default function WhyChooseUs() {
  const { t } = useLanguage();

  const reasons = [
    { icon: <Stethoscope size={28} />, title: 'why.experienced' },
    { icon: <ShieldCheck size={28} />, title: 'why.tech' },
    { icon: <Sparkles size={28} />, title: 'why.environment' },
    { icon: <Building2 size={28} />, title: 'why.facilities' },
    { icon: <MapPin size={28} />, title: 'why.location' },
    { icon: <Users size={28} />, title: 'why.trusted' },
  ];

  return (
    <section className="py-24 bg-primary-dark relative overflow-hidden text-white">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold mb-4"
          >
            {t('why.title')}
          </motion.h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-10">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-dark p-6 lg:p-8 rounded-3xl text-center hover:bg-white/10 transition-colors"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-white/10 flex items-center justify-center mb-4 text-primary-light">
                {reason.icon}
              </div>
              <h3 className="text-lg lg:text-xl font-medium">
                {t(reason.title)}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
