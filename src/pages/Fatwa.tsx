import React, { useState, useMemo } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { fatwas, fatwaTopics } from '@/lib/articlesData';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import Layout from '@/components/Layout';

const FatwaPage = () => {
  const { isRTL, language } = useLanguage();
  const [search, setSearch] = useState('');
  const [topic, setTopic] = useState('all');
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let result = fatwas;
    if (topic !== 'all') result = result.filter(f => f.topic === topic);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(f =>
        f.questionEn.toLowerCase().includes(q) || f.questionAr.includes(search) ||
        f.answerEn.toLowerCase().includes(q) || f.answerAr.includes(search)
      );
    }
    return result;
  }, [search, topic]);

  return (
    <Layout>
      <section className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <HelpCircle className="h-8 w-8 text-gold" />
            <h1 className="text-3xl font-bold">{isRTL ? 'الفتاوى' : 'Fatwas'}</h1>
          </div>
          <p className="text-primary-foreground/70 mb-6">{isRTL ? 'أسئلة وأجوبة شرعية من العلماء' : 'Islamic rulings and scholarly Q&A'}</p>
          <div className="relative max-w-md">
            <Search className="absolute top-3 start-3 h-4 w-4 text-primary-foreground/50" />
            <Input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={isRTL ? 'ابحث في الفتاوى...' : 'Search fatwas...'}
              className="ps-10 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
            />
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-10">
        <div className="flex flex-wrap gap-2 mb-8">
          {fatwaTopics.map(t => (
            <Button key={t.id} variant={topic === t.id ? 'default' : 'outline'} size="sm" onClick={() => setTopic(t.id)}>
              {language === 'ar' ? t.ar : t.en}
            </Button>
          ))}
        </div>

        <div className="space-y-4">
          {filtered.map(fatwa => (
            <div key={fatwa.id} className="rounded-xl border border-border bg-card overflow-hidden hover:border-gold/30 transition-colors">
              <button
                className="w-full p-5 flex items-start gap-3 text-start"
                onClick={() => setExpanded(expanded === fatwa.id ? null : fatwa.id)}
              >
                <HelpCircle className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{language === 'ar' ? fatwa.questionAr : fatwa.questionEn}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                      {language === 'ar' ? fatwa.topicAr : fatwa.topic}
                    </span>
                    <span className="text-xs text-muted-foreground">{language === 'ar' ? fatwa.scholarAr : fatwa.scholar}</span>
                  </div>
                </div>
                {expanded === fatwa.id ? <ChevronUp className="h-5 w-5 text-muted-foreground shrink-0" /> : <ChevronDown className="h-5 w-5 text-muted-foreground shrink-0" />}
              </button>
              {expanded === fatwa.id && (
                <div className="px-5 pb-5 pt-0 border-t border-border">
                  <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                    {language === 'ar' ? fatwa.answerAr : fatwa.answerEn}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-12">{isRTL ? 'لا توجد نتائج' : 'No fatwas found'}</p>
        )}
      </section>
    </Layout>
  );
};

export default FatwaPage;
