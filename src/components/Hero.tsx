import React from 'react';
import { motion } from 'motion/react';
import { Calendar, MessageCircle, Users, Award, Heart, Shield } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
  const { t, language } = useLanguage();
  
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-gradient-to-b from-primary-light to-white">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 rounded-bl-full -z-10" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-start"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-gray-900 leading-tight mb-6">
              {t('hero.headline').split('.').map((part, i, arr) => (
                <React.Fragment key={i}>
                  {part}
                  {i < arr.length - 1 && <span className="text-primary">.</span>}
                  <br className="hidden md:block" />
                </React.Fragment>
              ))}
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0">
              {t('hero.subheading')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#book" className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-medium transition-all shadow-xl shadow-primary/30 flex items-center justify-center gap-2 text-lg">
                <Calendar size={20} />
                {t('nav.book')}
              </a>
              <a href="https://wa.me/96592275152" target="_blank" rel="noreferrer" className="bg-white hover:bg-gray-50 text-emerald-600 border border-emerald-100 px-8 py-4 rounded-full font-medium transition-all shadow-lg flex items-center justify-center gap-2 text-lg">
                <MessageCircle size={20} />
                {t('hero.whatsapp')}
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] bg-gray-200">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000" 
                alt="IRIS Clinic" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            {/* Floating Stats */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className={`absolute top-10 ${language === 'ar' ? '-right-10' : '-left-10'} glass p-4 rounded-2xl flex items-center gap-4`}
            >
              <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                <Users size={24} />
              </div>
              <div>
                <p className="font-bold text-xl text-gray-900">10k+</p>
                <p className="text-sm text-gray-600 font-medium">{t('stat.patients')}</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
              className={`absolute bottom-20 ${language === 'ar' ? '-left-10' : '-right-10'} glass p-4 rounded-2xl flex items-center gap-4`}
            >
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <Award size={24} />
              </div>
              <div>
                <p className="font-bold text-xl text-gray-900">Expert</p>
                <p className="text-sm text-gray-600 font-medium">{t('stat.specialists')}</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
