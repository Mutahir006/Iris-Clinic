import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-gray-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-white font-serif font-bold text-xl">I</span>
              </div>
              <span className="font-serif font-bold text-2xl tracking-wider text-white">
                IRIS
              </span>
            </div>
            <p className="text-gray-400 mb-6">
              {t('about.desc')}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">{t('footer.quicklinks')}</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="hover:text-primary transition-colors">{t('nav.home')}</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">{t('nav.about')}</a></li>
              <li><a href="#doctors" className="hover:text-primary transition-colors">{t('nav.doctors')}</a></li>
              <li><a href="#gallery" className="hover:text-primary transition-colors">{t('nav.gallery')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">{t('nav.services')}</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="hover:text-primary transition-colors">{t('services.dental')}</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">{t('services.derma')}</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">{t('services.plastic')}</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">{t('services.laser')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">{t('contact.title')}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-primary mt-1 flex-shrink-0" />
                <span>{t('contact.address')}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-primary flex-shrink-0" />
                <span dir="ltr">+965 92275152</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-primary flex-shrink-0" />
                <span>info@irisclinic.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} IRIS Polyclinic Center. {t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
}
