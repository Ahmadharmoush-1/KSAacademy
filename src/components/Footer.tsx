import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Phone, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const Footer: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Trophy className="h-8 w-8" />
              <span className="font-bold text-xl">
                {language === 'ar' ? 'أكاديمية النخبة' : 'Elite Academy'}
              </span>
            </div>
            <p className="text-primary-foreground/80">
              {language === 'ar'
                ? 'أكاديمية رياضية رائدة في المملكة العربية السعودية'
                : 'Leading sports academy in Saudi Arabia'
              }
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">
              {language === 'ar' ? 'روابط سريعة' : 'Quick Links'}
            </h3>
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-primary-foreground/80 hover:text-white transition-colors">
                {t('nav.home')}
              </Link>
              <Link to="/activities" className="text-primary-foreground/80 hover:text-white transition-colors">
                {t('nav.activities')}
              </Link>
              <Link to="/register" className="text-primary-foreground/80 hover:text-white transition-colors">
                {t('nav.register')}
              </Link>
              <Link to="/dashboard" className="text-primary-foreground/80 hover:text-white transition-colors">
                {t('nav.dashboard')}
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">
              {language === 'ar' ? 'معلومات التواصل' : 'Contact Info'}
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-primary-foreground/80">
                <Phone className="h-4 w-4" />
                <span dir="ltr">+966 11 234 5678</span>
              </div>
              <div className="flex items-center gap-3 text-primary-foreground/80">
                <Mail className="h-4 w-4" />
                <span>info@eliteacademy.sa</span>
              </div>
              <div className="flex items-center gap-3 text-primary-foreground/80">
                <MapPin className="h-4 w-4" />
                <span>
                  {language === 'ar' ? 'الرياض، المملكة العربية السعودية' : 'Riyadh, Saudi Arabia'}
                </span>
              </div>
            </div>
          </div>

          {/* Activities */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">
              {language === 'ar' ? 'أنشطتنا' : 'Our Activities'}
            </h3>
            <div className="flex flex-col gap-2 text-primary-foreground/80">
              <span>{t('activities.football')}</span>
              <span>{t('activities.swimming')}</span>
              <span>{t('activities.karate')}</span>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/60">
          <p>
            © 2024 {language === 'ar' ? 'أكاديمية النخبة' : 'Elite Academy'}. 
            {language === 'ar' ? ' جميع الحقوق محفوظة.' : ' All rights reserved.'}
          </p>
        </div>
      </div>
    </footer>
  );
};