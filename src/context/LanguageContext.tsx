import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Language, string>> = {
  // Navigation
  "nav.home": { en: "Home", ar: "الرئيسية" },
  "nav.services": { en: "Services", ar: "الخدمات" },
  "nav.about": { en: "About Us", ar: "من نحن" },
  "nav.doctors": { en: "Our Doctors", ar: "أطباؤنا" },
  "nav.gallery": { en: "Gallery", ar: "معرض الصور" },
  "nav.contact": { en: "Contact", ar: "اتصل بنا" },
  "nav.book": { en: "Book Appointment", ar: "احجز موعداً" },

  // Hero
  "hero.headline": { en: "Your Smile. Your Beauty. Your Confidence.", ar: "ابتسامتك. جمالك. ثقتك." },
  "hero.subheading": { en: "Premium Dental, Dermatology & Cosmetic Care in Kuwait.", ar: "رعاية مميزة للأسنان والجلدية والتجميل في الكويت." },
  "hero.whatsapp": { en: "WhatsApp Us", ar: "راسلنا على واتساب" },

  // Stats
  "stat.patients": { en: "Thousands of happy patients", ar: "آلاف المرضى السعداء" },
  "stat.specialists": { en: "Experienced Specialists", ar: "أخصائيون ذوو خبرة" },
  "stat.equipment": { en: "Modern Equipment", ar: "معدات حديثة" },
  "stat.care": { en: "Personalized Care", ar: "رعاية شخصية" },

  // Services
  "services.title": { en: "Our Premium Services", ar: "خدماتنا المميزة" },
  "services.dental": { en: "Dental Services", ar: "خدمات الأسنان" },
  "services.cosmetic_dental": { en: "Cosmetic Dentistry", ar: "طب الأسنان التجميلي" },
  "services.whitening": { en: "Teeth Whitening", ar: "تبييض الأسنان" },
  "services.implants": { en: "Dental Implants", ar: "زراعة الأسنان" },
  "services.orthodontics": { en: "Orthodontics", ar: "تقويم الأسنان" },
  "services.skincare": { en: "Skin Care", ar: "العناية بالبشرة" },
  "services.derma": { en: "Dermatology", ar: "الجلدية" },
  "services.hair": { en: "Hair Care", ar: "العناية بالشعر" },
  "services.laser": { en: "Laser Treatments", ar: "علاجات الليزر" },
  "services.body": { en: "Body Shaping", ar: "نحت الجسم" },
  "services.facelift": { en: "Non Surgical Face Lifting", ar: "شد الوجه بدون جراحة" },
  "services.plastic": { en: "Plastic Surgery", ar: "جراحة التجميل" },
  "services.fillers": { en: "Fillers & Botox", ar: "فيلر وبوتكس" },
  "services.rejuvenation": { en: "Facial Rejuvenation", ar: "تجديد شباب الوجه" },

  // About
  "about.title": { en: "About IRIS Polyclinic", ar: "عن مستوصف آيرس" },
  "about.desc": { en: "IRIS Polyclinic Center is committed to providing advanced dental, dermatology and cosmetic treatments using modern technology and experienced specialists. Located in Bneid Al Qar, Kuwait City.", ar: "يلتزم مستوصف آيرس الطبي بتقديم علاجات متقدمة في طب الأسنان والجلدية والتجميل باستخدام أحدث التقنيات ونخبة من الأخصائيين. يقع في بنيد القار، مدينة الكويت." },
  
  // Doctors
  "doctors.title": { en: "Our Medical Experts", ar: "خبراؤنا الطبيون" },
  "doctors.dr_alberto": { en: "Dr. Alberto Caldeira", ar: "د. ألبرتو كالدريا" },
  "doctors.dr_alberto_title": { en: "Plastic Surgery & Aesthetic Specialist", ar: "أخصائي جراحة التجميل" },
  "doctors.dr_placeholder1": { en: "Dr. Sarah Ahmed", ar: "د. سارة أحمد" },
  "doctors.dr_placeholder1_title": { en: "Consultant Dermatologist", ar: "استشاري أمراض جلدية" },
  "doctors.dr_placeholder2": { en: "Dr. Khalid Yousef", ar: "د. خالد يوسف" },
  "doctors.dr_placeholder2_title": { en: "Orthodontist", ar: "أخصائي تقويم أسنان" },
  "doctors.experience": { en: "Experience:", ar: "الخبرة:" },
  "doctors.years": { en: "36+ Years", ar: "36+ سنة" },
  "doctors.years_15": { en: "15+ Years", ar: "15+ سنة" },
  "doctors.years_10": { en: "10+ Years", ar: "10+ سنة" },

  // Why Choose Us
  "why.title": { en: "Why Choose IRIS", ar: "لماذا تختار آيرس" },
  "why.experienced": { en: "Experienced Doctors", ar: "أطباء ذوو خبرة" },
  "why.tech": { en: "Latest Medical Technology", ar: "أحدث التقنيات الطبية" },
  "why.environment": { en: "Comfortable Environment", ar: "بيئة مريحة" },
  "why.facilities": { en: "Premium Facilities", ar: "مرافق مميزة" },
  "why.location": { en: "Convenient Location", ar: "موقع ملائم" },
  "why.trusted": { en: "Trusted by Thousands", ar: "موثوق به من قبل الآلاف" },

  // Booking
  "book.title": { en: "Book Your Appointment", ar: "احجز موعدك" },
  "book.name": { en: "Full Name", ar: "الاسم الكامل" },
  "book.phone": { en: "Phone Number", ar: "رقم الهاتف" },
  "book.whatsapp": { en: "WhatsApp Number", ar: "رقم الواتساب" },
  "book.email": { en: "Email Address", ar: "البريد الإلكتروني" },
  "book.department": { en: "Select Department", ar: "اختر القسم" },
  "book.doctor": { en: "Select Doctor", ar: "اختر الطبيب" },
  "book.date": { en: "Preferred Date", ar: "التاريخ المفضل" },
  "book.time": { en: "Preferred Time", ar: "الوقت المفضل" },
  "book.message": { en: "Message / Treatment Needed", ar: "الرسالة / العلاج المطلوب" },
  "book.submit": { en: "Confirm Booking", ar: "تأكيد الحجز" },
  "book.success": { en: "Appointment request sent successfully! We will contact you soon.", ar: "تم إرسال طلب الموعد بنجاح! سنتصل بك قريباً." },

  // Testimonials & Gallery
  "test.title": { en: "Patient Testimonials", ar: "آراء المرضى" },
  "gallery.title": { en: "Our Clinic", ar: "عيادتنا" },

  // Contact & Footer
  "contact.title": { en: "Contact Us", ar: "اتصل بنا" },
  "contact.address": { en: "Bneid Al Qar, Kuwait City, Kuwait", ar: "بنيد القار، مدينة الكويت، الكويت" },
  "contact.open": { en: "Open Daily until 8 PM", ar: "مفتوح يومياً حتى 8 مساءً" },
  "footer.rights": { en: "All rights reserved.", ar: "جميع الحقوق محفوظة." },
  "footer.quicklinks": { en: "Quick Links", ar: "روابط سريعة" },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    if (language === 'ar') {
      document.body.classList.add('rtl');
      document.body.classList.remove('ltr');
    } else {
      document.body.classList.add('ltr');
      document.body.classList.remove('rtl');
    }
  }, [language]);

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
