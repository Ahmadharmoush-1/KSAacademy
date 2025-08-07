import React, { createContext, useContext, useState, useEffect } from 'react';

interface LanguageContextType {
  language: 'en' | 'ar';
  setLanguage: (lang: 'en' | 'ar') => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translation dictionaries
const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.activities': 'Activities',
    'nav.register': 'Register',
    'nav.dashboard': 'Dashboard',
    'nav.contact': 'Contact',
    
    // Hero Section
    'hero.title': 'Elite Sports Academy',
    'hero.subtitle': 'Developing Champions in Football, Swimming & Karate',
    'hero.description': 'Join our world-class academy and unlock your athletic potential with professional coaching and state-of-the-art facilities.',
    'hero.cta.register': 'Register Now',
    'hero.cta.learn': 'Learn More',
    
    // Activities
    'activities.title': 'Our Programs',
    'activities.football': 'Football Academy',
    'activities.football.desc': 'Professional football training for all skill levels',
    'activities.swimming': 'Swimming Program',
    'activities.swimming.desc': 'Expert swimming coaching and water safety',
    'activities.karate': 'Karate Classes',
    'activities.karate.desc': 'Traditional martial arts and self-defense',
    
    // Registration
    'register.title': 'Register for Academy',
    'register.subtitle': 'Start your athletic journey today',
    'register.form.firstname': 'First Name',
    'register.form.lastname': 'Last Name',
    'register.form.email': 'Email Address',
    'register.form.phone': 'Phone Number',
    'register.form.birthdate': 'Birth Date',
    'register.form.activity': 'Select Activity',
    'register.form.submit': 'Complete Registration',
    
    // Dashboard
    'dashboard.title': 'My Dashboard',
    'dashboard.welcome': 'Welcome back',
    'dashboard.subscription': 'Subscription Status',
    'dashboard.payments': 'Payment History',
    'dashboard.schedule': 'Training Schedule',
    'dashboard.notifications': 'Notifications',
    
    // Subscription Status
    'subscription.active': 'Active',
    'subscription.pending': 'Pending',
    'subscription.expired': 'Expired',
    'subscription.renew': 'Renew Subscription',
    
    // Payment
    'payment.title': 'Payment Information',
    'payment.method': 'Payment Method',
    'payment.amount': 'Amount',
    'payment.process': 'Process Payment',
    
    // Dashboard Stats
    'stats.activeStudents': 'Active Students',
    'stats.championships': 'Championships Won',
    'stats.experience': 'Years Experience',
    'stats.academyStats': 'Academy Stats',
    
    // Common
    'common.loading': 'Loading...',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.previous': 'Previous',
    'common.quickActions': 'Quick Actions',
    'common.makePayment': 'Make Payment',
    'common.bookSession': 'Book Session',
    'common.updateProfile': 'Update Profile',
    'common.viewAll': 'View All',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.activities': 'الأنشطة',
    'nav.register': 'التسجيل',
    'nav.dashboard': 'لوحة التحكم',
    'nav.contact': 'اتصل بنا',
    
    // Hero Section
    'hero.title': 'أكاديمية الرياضة النخبة',
    'hero.subtitle': 'تطوير الأبطال في كرة القدم والسباحة والكاراتيه',
    'hero.description': 'انضم إلى أكاديميتنا عالمية المستوى واكتشف إمكاناتك الرياضية مع التدريب المهني والمرافق الحديثة.',
    'hero.cta.register': 'سجل الآن',
    'hero.cta.learn': 'اعرف المزيد',
    
    // Activities
    'activities.title': 'برامجنا',
    'activities.football': 'أكاديمية كرة القدم',
    'activities.football.desc': 'تدريب كرة قدم احترافي لجميع المستويات',
    'activities.swimming': 'برنامج السباحة',
    'activities.swimming.desc': 'تدريب السباحة المتخصص والسلامة المائية',
    'activities.karate': 'دروس الكاراتيه',
    'activities.karate.desc': 'فنون القتال التقليدية والدفاع عن النفس',
    
    // Registration
    'register.title': 'التسجيل في الأكاديمية',
    'register.subtitle': 'ابدأ رحلتك الرياضية اليوم',
    'register.form.firstname': 'الاسم الأول',
    'register.form.lastname': 'اسم العائلة',
    'register.form.email': 'البريد الإلكتروني',
    'register.form.phone': 'رقم الهاتف',
    'register.form.birthdate': 'تاريخ الميلاد',
    'register.form.activity': 'اختر النشاط',
    'register.form.submit': 'إكمال التسجيل',
    
    // Dashboard
    'dashboard.title': 'لوحة التحكم',
    'dashboard.welcome': 'مرحباً بعودتك',
    'dashboard.subscription': 'حالة الاشتراك',
    'dashboard.payments': 'تاريخ المدفوعات',
    'dashboard.schedule': 'جدول التدريب',
    'dashboard.notifications': 'الإشعارات',
    
    // Subscription Status
    'subscription.active': 'نشط',
    'subscription.pending': 'قيد الانتظار',
    'subscription.expired': 'منتهي الصلاحية',
    'subscription.renew': 'تجديد الاشتراك',
    
    // Payment
    'payment.title': 'معلومات الدفع',
    'payment.method': 'طريقة الدفع',
    'payment.amount': 'المبلغ',
    'payment.process': 'معالجة الدفع',
    
    // Dashboard Stats
    'stats.activeStudents': 'الطلاب النشطون',
    'stats.championships': 'البطولات المحققة',
    'stats.experience': 'سنوات الخبرة',
    'stats.academyStats': 'إحصائيات الأكاديمية',
    
    // Common
    'common.loading': 'جاري التحميل...',
    'common.save': 'حفظ',
    'common.cancel': 'إلغاء',
    'common.edit': 'تعديل',
    'common.delete': 'حذف',
    'common.back': 'رجوع',
    'common.next': 'التالي',
    'common.previous': 'السابق',
    'common.quickActions': 'الإجراءات السريعة',
    'common.makePayment': 'إجراء دفعة',
    'common.bookSession': 'حجز جلسة',
    'common.updateProfile': 'تحديث الملف الشخصي',
    'common.viewAll': 'عرض الكل',
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<'en' | 'ar'>(() => {
    const saved = localStorage.getItem('academy-language');
    return (saved as 'en' | 'ar') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('academy-language', language);
    document.documentElement.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', language);
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};