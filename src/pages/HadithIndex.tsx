import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { hadithBooks } from '@/lib/hadithData';
import { BookText } from 'lucide-react';
import Layout from '@/components/Layout';

const HadithIndex = () => {
  const { isRTL, language } = useLanguage();

  return (
    <Layout>
      <section className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <BookText className="h-8 w-8 text-gold" />
            <h1 className="text-3xl font-bold">{isRTL ? 'الحديث الشريف' : 'Hadith Collections'}</h1>
          </div>
          <p className="text-primary-foreground/70">{isRTL ? 'تصفح الكتب الستة الرئيسية للحديث النبوي الشريف' : 'Browse the six major books of Prophetic Hadith'}</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {hadithBooks.map((book, i) => (
            <Link
              key={book.id}
              to={`/hadith/${book.id}`}
              className="group relative overflow-hidden rounded-xl p-6 text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-xl animate-fade-in"
              style={{ animationDelay: `${0.1 + i * 0.1}s`, opacity: 0 }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${book.gradient}`} />
              <div className="relative z-10 space-y-3">
                <BookText className="h-8 w-8 opacity-80" />
                <h3 className="text-xl font-bold">{language === 'ar' ? book.nameAr : book.nameEn}</h3>
                <p className="text-sm opacity-80 font-arabic">{book.nameAr}</p>
                <div className="flex items-center justify-between text-sm opacity-75 pt-2 border-t border-white/20">
                  <span>{language === 'ar' ? book.authorAr : book.author}</span>
                  <span>{book.hadithCount} {isRTL ? 'حديث' : 'hadiths'}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default HadithIndex;
