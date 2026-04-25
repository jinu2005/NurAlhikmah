import React, { useState, useMemo } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { articles, articleCategories } from '@/lib/articlesData';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, FileText, Calendar, Clock } from 'lucide-react';
import Layout from '@/components/Layout';

const Articles = () => {
  const { isRTL, language } = useLanguage();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const filtered = useMemo(() => {
    let result = articles;
    if (category !== 'all') result = result.filter(a => a.category === category);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(a =>
        a.titleEn.toLowerCase().includes(q) || a.titleAr.includes(search) ||
        a.excerptEn.toLowerCase().includes(q) || a.excerptAr.includes(search)
      );
    }
    return result;
  }, [search, category]);

  return (
    <Layout>
      <section className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="h-8 w-8 text-gold" />
            <h1 className="text-3xl font-bold">{isRTL ? 'المقالات' : 'Articles'}</h1>
          </div>
          <p className="text-primary-foreground/70 mb-6">{isRTL ? 'مقالات إسلامية متنوعة في مختلف المجالات' : 'Diverse Islamic articles across various topics'}</p>
          <div className="relative max-w-md">
            <Search className="absolute top-3 start-3 h-4 w-4 text-primary-foreground/50" />
            <Input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={isRTL ? 'ابحث في المقالات...' : 'Search articles...'}
              className="ps-10 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
            />
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-10">
        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {articleCategories.map(c => (
            <Button
              key={c.id}
              variant={category === c.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setCategory(c.id)}
            >
              {language === 'ar' ? c.ar : c.en}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(article => (
            <div key={article.id} className="rounded-xl border border-border bg-card p-6 space-y-3 hover:border-gold/30 transition-colors hover:shadow-md">
              <span className="inline-block text-xs font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                {language === 'ar' ? article.categoryAr : article.category}
              </span>
              <h3 className="text-lg font-semibold text-foreground">{language === 'ar' ? article.titleAr : article.titleEn}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{language === 'ar' ? article.excerptAr : article.excerptEn}</p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2 border-t border-border">
                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{article.date}</span>
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{article.readTime}</span>
              </div>
            </div>
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-12">{isRTL ? 'لا توجد نتائج' : 'No articles found'}</p>
        )}
      </section>
    </Layout>
  );
};

export default Articles;
