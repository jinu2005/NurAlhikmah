import React, { useEffect, useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { hadithBooks, fetchHadithBook, getPagedHadiths, searchHadiths, type Hadith } from '@/lib/hadithData';
import Layout from '@/components/Layout';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorMessage from '@/components/ErrorMessage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, ArrowRight, Search, ChevronLeft, ChevronRight } from 'lucide-react';

const PER_PAGE = 20;

const HadithBookPage = () => {
  const { bookId } = useParams<{ bookId: string }>();
  const { isRTL, language } = useLanguage();
  const book = hadithBooks.find(b => b.id === bookId);

  const [allHadiths, setAllHadiths] = useState<Hadith[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  const load = async () => {
    if (!bookId) return;
    setLoading(true);
    setError('');
    try {
      const data = await fetchHadithBook(bookId);
      setAllHadiths(data);
    } catch {
      setError(isRTL ? 'فشل في تحميل الأحاديث. حاول مرة أخرى.' : 'Failed to load hadiths. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [bookId]);

  const searched = useMemo(() => search ? searchHadiths(allHadiths, search) : allHadiths, [allHadiths, search]);
  const { items, totalPages, total } = getPagedHadiths(searched, page, PER_PAGE);

  useEffect(() => { setPage(1); }, [search]);

  if (!book) return <Layout><ErrorMessage message="Book not found" /></Layout>;

  return (
    <Layout>
      <section className="bg-primary text-primary-foreground py-10">
        <div className="container mx-auto px-4">
          <Link to="/hadith" className="inline-flex items-center gap-1 text-sm text-primary-foreground/70 hover:text-primary-foreground mb-4">
            {isRTL ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
            {isRTL ? 'العودة للكتب' : 'Back to Books'}
          </Link>
          <h1 className="text-2xl md:text-3xl font-bold">
            {language === 'ar' ? book.nameAr : book.nameEn}
          </h1>
          <p className="text-primary-foreground/70 text-sm mt-1">
            {language === 'ar' ? book.authorAr : book.author} • {total.toLocaleString()} {isRTL ? 'حديث' : 'hadiths'}
          </p>
          <div className="relative max-w-sm mt-4">
            <Search className="absolute top-3 start-3 h-4 w-4 text-primary-foreground/50" />
            <Input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={isRTL ? 'ابحث في الأحاديث...' : 'Search hadiths...'}
              className="ps-10 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
            />
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-10">
        {loading && <LoadingSpinner />}
        {error && <ErrorMessage message={error} onRetry={load} />}
        {!loading && !error && (
          <>
            <div className="space-y-4">
              {items.map(h => (
                <div key={h.id} className="rounded-xl border border-border bg-card p-5 space-y-3 hover:border-gold/30 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                      {h.id}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {isRTL ? `الباب ${h.chapterId}` : `Chapter ${h.chapterId}`}
                    </span>
                  </div>
                  <p className="font-arabic text-lg leading-[2] text-foreground" dir="rtl">{h.arabic}</p>
                  <div className="border-t border-border pt-3 space-y-1">
                    <p className="text-sm text-gold font-medium">{h.english.narrator}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{h.english.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {items.length === 0 && (
              <p className="text-center text-muted-foreground py-12">{isRTL ? 'لا توجد نتائج' : 'No results found'}</p>
            )}

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="text-sm text-muted-foreground px-3">{page} / {totalPages}</span>
                <Button variant="outline" size="sm" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </>
        )}
      </section>
    </Layout>
  );
};

export default HadithBookPage;
