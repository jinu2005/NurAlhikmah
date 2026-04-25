import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations: Record<string, Record<Language, string>> = {
  // Nav
  'nav.home': { ar: 'الرئيسية', en: 'Home' },
  'nav.quran': { ar: 'القرآن الكريم', en: 'Quran' },
  'nav.hadith': { ar: 'الحديث الشريف', en: 'Hadith' },
  'nav.tafsir': { ar: 'التفسير', en: 'Tafsir' },
  'nav.articles': { ar: 'المقالات', en: 'Articles' },
  'nav.fatwa': { ar: 'الفتاوى', en: 'Fatwa' },
  // Hero
  'hero.welcome': { ar: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ', en: 'In the name of Allah, the Most Gracious, the Most Merciful' },
  'hero.subtitle': { ar: 'منصة المعرفة الإسلامية الشاملة', en: 'Your Comprehensive Islamic Knowledge Platform' },
  'hero.description': { ar: 'استكشف القرآن الكريم والحديث الشريف والتفسير والمقالات الإسلامية في مكان واحد', en: 'Explore the Holy Quran, Hadith, Tafsir, and Islamic articles all in one place' },
  'hero.explore': { ar: 'ابدأ الاستكشاف', en: 'Start Exploring' },
  'hero.search_placeholder': { ar: 'ابحث في القرآن والحديث...', en: 'Search Quran, Hadith...' },
  // Sections
  'section.quran_desc': { ar: '١١٤ سورة مع التفسير', en: '114 Surahs with Tafsir' },
  'section.hadith_desc': { ar: '٦ كتب حديث رئيسية', en: '6 Major Hadith Books' },
  'section.tafsir_desc': { ar: 'تفسير مرتبط بالآيات', en: 'Verse-linked Tafsir' },
  'section.articles_desc': { ar: 'مقالات إسلامية متنوعة', en: 'Diverse Islamic Articles' },
  'section.fatwa_desc': { ar: 'أسئلة وأجوبة شرعية', en: 'Islamic Q&A Rulings' },
  // Stats
  'stats.surahs': { ar: 'سورة', en: 'Surahs' },
  'stats.ayahs': { ar: 'آية', en: 'Ayahs' },
  'stats.hadiths': { ar: 'حديث+', en: 'Hadiths+' },
  'stats.books': { ar: 'كتب حديث', en: 'Hadith Books' },
  // Footer
  'footer.about': { ar: 'عن المنصة', en: 'About Platform' },
  'footer.about_desc': { ar: 'منصة إسلامية شاملة تهدف إلى نشر المعرفة الإسلامية الصحيحة بطريقة عصرية وسهلة الوصول.', en: 'A comprehensive Islamic platform dedicated to spreading authentic Islamic knowledge in a modern, accessible way.' },
  'footer.links': { ar: 'روابط سريعة', en: 'Quick Links' },
  'footer.resources': { ar: 'المصادر', en: 'Resources' },
  'footer.contact': { ar: 'تواصل معنا', en: 'Contact Us' },
  'footer.rights': { ar: 'جميع الحقوق محفوظة', en: 'All rights reserved' },
  'footer.platform_name': { ar: 'نور المعرفة', en: 'Noor Al-Maarifa' },
  // Theme
  'theme.light': { ar: 'فاتح', en: 'Light' },
  'theme.dark': { ar: 'داكن', en: 'Dark' },
  // Common
  'common.read_more': { ar: 'اقرأ المزيد', en: 'Read More' },
  'common.search': { ar: 'بحث', en: 'Search' },
  'common.loading': { ar: 'جاري التحميل...', en: 'Loading...' },
  'common.login': { ar: 'تسجيل الدخول', en: 'Login' },
  'common.signup': { ar: 'إنشاء حساب', en: 'Sign Up' },
  // Featured
  'featured.daily_ayah': { ar: 'آية اليوم', en: 'Ayah of the Day' },
  'featured.daily_hadith': { ar: 'حديث اليوم', en: 'Hadith of the Day' },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem('lang') as Language) || 'en';
  });

  const isRTL = language === 'ar';

  useEffect(() => {
    localStorage.setItem('lang', language);
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language, isRTL]);

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
