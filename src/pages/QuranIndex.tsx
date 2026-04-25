import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { surahs } from '@/lib/quranData';
import { Input } from '@/components/ui/input';
import { Search, BookOpen } from 'lucide-react';
import Layout from '@/components/Layout';

const QuranIndex = () => {
  const { t, isRTL, language } = useLanguage();
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    if (!search) return surahs;
    const q = search.toLowerCase();
    return surahs.filter(s =>
      s.nameAr.includes(search) ||
      s.nameEn.toLowerCase().includes(q) ||
      s.englishTranslation.toLowerCase().includes(q) ||
      s.number.toString() === search
    );
  }, [search]);

  return (
    <Layout>
      <section className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="h-8 w-8 text-gold" />
            <h1 className="text-3xl font-bold">{t('nav.quran')}</h1>
          </div>
          <p className="text-primary-foreground/70 mb-6">{isRTL ? 'تصفح جميع سور القرآن الكريم' : 'Browse all 114 Surahs of the Holy Quran'}</p>
          <div className="relative max-w-md">
            <Search className="absolute top-3 start-3 h-4 w-4 text-primary-foreground/50" />
            <Input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={isRTL ? 'ابحث عن سورة...' : 'Search for a Surah...'}
              className="ps-10 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
            />
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {filtered.map(s => (
            <Link
              key={s.number}
              to={`/quran/${s.number}`}
              className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:shadow-md hover:border-gold/50"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-sm">
                {s.number}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-foreground text-sm truncate">{language === 'ar' ? s.nameAr : s.nameEn}</h3>
                  <span className="font-arabic text-gold text-lg shrink-0">{s.nameAr}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                  <span>{s.englishTranslation}</span>
                  <span>•</span>
                  <span>{s.ayahCount} {isRTL ? 'آية' : 'Ayahs'}</span>
                  <span>•</span>
                  <span>{isRTL ? s.revelationTypeAr : s.revelationType}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-12">{isRTL ? 'لا توجد نتائج' : 'No results found'}</p>
        )}
      </section>
    </Layout>
  );
};

export default QuranIndex;
