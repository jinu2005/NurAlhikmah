import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { BookOpen, BookText, Search, FileText, HelpCircle, ArrowRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import IslamicPattern from '@/components/IslamicPattern';
import Layout from '@/components/Layout';

const sectionCards = [
  { key: 'nav.quran', desc: 'section.quran_desc', path: '/quran', icon: BookOpen, gradient: 'from-islamic-blue to-islamic-blue-light' },
  { key: 'nav.hadith', desc: 'section.hadith_desc', path: '/hadith', icon: BookText, gradient: 'from-islamic-green to-emerald-600' },
  { key: 'nav.tafsir', desc: 'section.tafsir_desc', path: '/tafsir', icon: Search, gradient: 'from-gold-dark to-gold' },
  { key: 'nav.articles', desc: 'section.articles_desc', path: '/articles', icon: FileText, gradient: 'from-purple-700 to-purple-500' },
  { key: 'nav.fatwa', desc: 'section.fatwa_desc', path: '/fatwa', icon: HelpCircle, gradient: 'from-rose-700 to-rose-500' },
];

const stats = [
  { num: '114', key: 'stats.surahs' },
  { num: '6,236', key: 'stats.ayahs' },
  { num: '50,000', key: 'stats.hadiths' },
  { num: '6', key: 'stats.books' },
];

const Index = () => {
  const { t, isRTL } = useLanguage();

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <IslamicPattern />
        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            {/* Bismillah */}
            <p className="font-arabic text-2xl md:text-4xl text-gold animate-fade-in opacity-0" style={{ animationDelay: '0.1s' }}>
              {t('hero.welcome')}
            </p>

            <h1 className="text-3xl md:text-5xl font-bold leading-tight animate-fade-in opacity-0" style={{ animationDelay: '0.3s' }}>
              {t('hero.subtitle')}
            </h1>

            <p className="text-base md:text-lg opacity-80 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.5s', opacity: 0 }}>
              {t('hero.description')}
            </p>

            {/* Search Bar */}
            <div className="flex max-w-lg mx-auto gap-2 animate-fade-in" style={{ animationDelay: '0.7s', opacity: 0 }}>
              <Input
                placeholder={t('hero.search_placeholder')}
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus-visible:ring-gold"
              />
              <Button className="bg-gold text-accent-foreground hover:bg-gold-dark shrink-0">
                <Search className="h-4 w-4" />
              </Button>
            </div>

            <div className="animate-fade-in" style={{ animationDelay: '0.9s', opacity: 0 }}>
              <Link to="/quran">
                <Button size="lg" className="bg-gold text-accent-foreground hover:bg-gold-dark gap-2 text-base">
                  {t('hero.explore')}
                  <ArrowRight className={`h-4 w-4 ${isRTL ? 'rotate-180' : ''}`} />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full h-auto">
            <path d="M0 60V20C240 0 480 40 720 30C960 20 1200 0 1440 20V60H0Z" fill="hsl(var(--background))" />
          </svg>
        </div>
      </section>

      {/* Section Cards */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {sectionCards.map((card, i) => (
            <Link
              key={card.path}
              to={card.path}
              className="group relative overflow-hidden rounded-xl p-6 text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-xl animate-fade-in"
              style={{ animationDelay: `${0.2 + i * 0.1}s`, opacity: 0, background: `linear-gradient(135deg, var(--tw-gradient-stops))` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient}`} />
              <div className="relative z-10 space-y-3">
                <card.icon className="h-8 w-8 opacity-80" />
                <h3 className="text-lg font-bold">{t(card.key)}</h3>
                <p className="text-sm opacity-75">{t(card.desc)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-muted islamic-pattern">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={stat.key} className="text-center space-y-2 animate-fade-in" style={{ animationDelay: `${0.2 + i * 0.1}s`, opacity: 0 }}>
                <p className="text-3xl md:text-4xl font-bold text-gold">{stat.num}</p>
                <p className="text-sm text-muted-foreground font-medium">{t(stat.key)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured - Daily Ayah placeholder */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-border bg-card p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-gold" />
              <h3 className="font-semibold text-foreground">{t('featured.daily_ayah')}</h3>
            </div>
            <p className="font-arabic text-xl leading-loose text-foreground">
              إِنَّ مَعَ الْعُسْرِ يُسْرًا
            </p>
            <p className="text-sm text-muted-foreground">
              {isRTL ? 'سورة الشرح - الآية ٦' : 'Surah Ash-Sharh - Verse 6'}
            </p>
            <p className="text-sm text-muted-foreground italic">
              "Indeed, with hardship comes ease."
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-gold" />
              <h3 className="font-semibold text-foreground">{t('featured.daily_hadith')}</h3>
            </div>
            <p className="font-arabic text-lg leading-loose text-foreground">
              خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ
            </p>
            <p className="text-sm text-muted-foreground">
              {isRTL ? 'صحيح البخاري' : 'Sahih Al-Bukhari'}
            </p>
            <p className="text-sm text-muted-foreground italic">
              "The best of you are those who learn the Quran and teach it."
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
