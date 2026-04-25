import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { surahs } from '@/lib/quranData';
import Layout from '@/components/Layout';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorMessage from '@/components/ErrorMessage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, ArrowRight, Search, ChevronLeft, ChevronRight, BookOpen, Loader2 } from 'lucide-react';

interface Ayah {
  number: number;
  numberInSurah: number;
  text: string;
  translation?: string;
}

const AYAHS_PER_PAGE = 20;

const SurahDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { isRTL, language } = useLanguage();
  const surahNum = Number(id);
  const surah = surahs.find(s => s.number === surahNum);

  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [openTafsir, setOpenTafsir] = useState<Record<number, string | 'loading' | 'error'>>({});

  const fetchAyahs = useCallback(async () => {
    if (!surahNum || surahNum < 1 || surahNum > 114) return;
    setLoading(true);
    setError('');
    try {
      // Fetch Arabic + English translation in parallel
      const [arRes, enRes] = await Promise.all([
        fetch(`https://api.alquran.cloud/v1/surah/${surahNum}/quran-uthmani`),
        fetch(`https://api.alquran.cloud/v1/surah/${surahNum}/en.sahih`),
      ]);
      if (!arRes.ok) throw new Error('Arabic fetch failed');
      const arJson = await arRes.json();
      const arAyahs = arJson?.data?.ayahs ?? [];
      let enAyahs: any[] = [];
      if (enRes.ok) {
        const enJson = await enRes.json();
        enAyahs = enJson?.data?.ayahs ?? [];
      }
      const merged: Ayah[] = arAyahs.map((a: any, i: number) => ({
        number: a.number,
        numberInSurah: a.numberInSurah,
        text: a.text ?? '',
        translation: enAyahs[i]?.text ?? '',
      }));
      setAyahs(merged);
    } catch (e) {
      setError(isRTL ? 'فشل في تحميل الآيات. حاول مرة أخرى.' : 'Failed to load ayahs. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [surahNum, isRTL]);

  useEffect(() => {
    setOpenTafsir({});
    setPage(1);
    fetchAyahs();
  }, [fetchAyahs]);

  const filtered = useMemo(() => {
    if (!search) return ayahs;
    const q = search.toLowerCase();
    return ayahs.filter(a =>
      a.text.includes(search) ||
      a.numberInSurah.toString() === search ||
      (a.translation ?? '').toLowerCase().includes(q)
    );
  }, [ayahs, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / AYAHS_PER_PAGE));
  const paged = filtered.slice((page - 1) * AYAHS_PER_PAGE, page * AYAHS_PER_PAGE);

  useEffect(() => { setPage(1); }, [search]);

  const toggleTafsir = async (ayahNumber: number) => {
    if (openTafsir[ayahNumber] && openTafsir[ayahNumber] !== 'error') {
      setOpenTafsir(prev => {
        const next = { ...prev };
        delete next[ayahNumber];
        return next;
      });
      return;
    }
    setOpenTafsir(prev => ({ ...prev, [ayahNumber]: 'loading' }));
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/ayah/${ayahNumber}/ar.muyassar`);
      if (!res.ok) throw new Error('tafsir failed');
      const json = await res.json();
      const text = json?.data?.text ?? '';
      setOpenTafsir(prev => ({ ...prev, [ayahNumber]: text || (isRTL ? 'لا يوجد تفسير' : 'No tafsir available') }));
    } catch {
      setOpenTafsir(prev => ({ ...prev, [ayahNumber]: 'error' }));
    }
  };

  if (!surah) return <Layout><ErrorMessage message={isRTL ? 'السورة غير موجودة' : 'Surah not found'} /></Layout>;

  return (
    <Layout>
      <section className="bg-primary text-primary-foreground py-10">
        <div className="container mx-auto px-4">
          <Link to="/quran" className="inline-flex items-center gap-1 text-sm text-primary-foreground/70 hover:text-primary-foreground mb-4">
            {isRTL ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
            {isRTL ? 'العودة للسور' : 'Back to Surahs'}
          </Link>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">
                {language === 'ar' ? surah.nameAr : surah.nameEn}
                <span className="text-gold mx-3 font-arabic">{surah.nameAr}</span>
              </h1>
              <p className="text-primary-foreground/70 text-sm mt-1">
                {surah.englishTranslation} • {surah.ayahCount} {isRTL ? 'آية' : 'Ayahs'} • {isRTL ? surah.revelationTypeAr : surah.revelationType}
              </p>
            </div>
            <div className="flex gap-2">
              {surahNum > 1 && (
                <Link to={`/quran/${surahNum - 1}`}>
                  <Button size="sm" variant="outline" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                </Link>
              )}
              {surahNum < 114 && (
                <Link to={`/quran/${surahNum + 1}`}>
                  <Button size="sm" variant="outline" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
              )}
            </div>
          </div>
          {ayahs.length > 10 && (
            <div className="relative max-w-sm mt-4">
              <Search className="absolute top-3 start-3 h-4 w-4 text-primary-foreground/50" />
              <Input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder={isRTL ? 'ابحث في الآيات...' : 'Search ayahs...'}
                className="ps-10 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
              />
            </div>
          )}
        </div>
      </section>

      <section className="container mx-auto px-4 py-10">
        {loading && <LoadingSpinner />}
        {error && <ErrorMessage message={error} onRetry={fetchAyahs} />}
        {!loading && !error && (
          <>
            {surahNum !== 1 && surahNum !== 9 && (
              <p className="text-center font-arabic text-2xl text-gold mb-8">بِسۡمِ اللّٰهِ الرَّحۡمٰنِ الرَّحِيۡمِ</p>
            )}

            <div className="space-y-4">
              {paged.map(a => {
                const tafsir = openTafsir[a.number];
                const isOpen = !!tafsir;
                return (
                  <div key={a.number} className="rounded-xl border border-border bg-card p-5 hover:border-gold/30 transition-colors">
                    <div className="flex items-start gap-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                        {a.numberInSurah}
                      </span>
                      <div className="flex-1 space-y-3">
                        <p className="font-arabic text-xl md:text-2xl leading-[2.2] text-foreground text-right" dir="rtl">
                          {a.text}
                        </p>
                        {a.translation && (
                          <p className="text-sm text-muted-foreground leading-relaxed border-t border-border pt-3" dir="ltr">
                            {a.translation}
                          </p>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleTafsir(a.number)}
                          className="text-gold hover:text-gold hover:bg-gold/10 -ms-2"
                        >
                          {tafsir === 'loading' ? (
                            <Loader2 className="h-4 w-4 me-1 animate-spin" />
                          ) : (
                            <BookOpen className="h-4 w-4 me-1" />
                          )}
                          {isOpen
                            ? (isRTL ? 'إخفاء التفسير' : 'Hide Tafsir')
                            : (isRTL ? 'عرض التفسير' : 'Show Tafsir')}
                        </Button>
                        {tafsir === 'error' && (
                          <p className="text-sm text-destructive">{isRTL ? 'فشل تحميل التفسير' : 'Failed to load tafsir'}</p>
                        )}
                        {tafsir && tafsir !== 'loading' && tafsir !== 'error' && (
                          <div className="rounded-lg bg-muted/50 border border-border p-4 text-right" dir="rtl">
                            <p className="text-xs font-semibold text-gold mb-2">{isRTL ? 'التفسير الميسر' : 'Tafsir Al-Muyassar'}</p>
                            <p className="font-arabic text-base leading-relaxed text-foreground">{tafsir}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {paged.length === 0 && (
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

export default SurahDetail;
