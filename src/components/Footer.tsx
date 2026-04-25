import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { BookOpen, BookText, FileText, HelpCircle, Search, Heart } from 'lucide-react';

const Footer = () => {
  const { t, isRTL } = useLanguage();

  const quickLinks = [
    { label: t('nav.quran'), path: '/quran' },
    { label: t('nav.hadith'), path: '/hadith' },
    { label: t('nav.tafsir'), path: '/tafsir' },
    { label: t('nav.articles'), path: '/articles' },
    { label: t('nav.fatwa'), path: '/fatwa' },
  ];

  return (
    <footer className="border-t border-border bg-card islamic-pattern">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <span className="font-arabic text-sm font-bold">نور</span>
              </div>
              <h3 className="text-lg font-bold text-foreground">{t('footer.platform_name')}</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t('footer.about_desc')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
              {t('footer.links')}
            </h3>
            <ul className="space-y-2">
              {quickLinks.map(link => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-muted-foreground hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
              {t('footer.resources')}
            </h3>
            <ul className="space-y-2">
              <li><span className="text-sm text-muted-foreground">API: al-salihin.com</span></li>
              <li><span className="text-sm text-muted-foreground">Hadith: hadith-json</span></li>
              <li><span className="text-sm text-muted-foreground">Quran: fawazahmed0</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {t('footer.platform_name')}. {t('footer.rights')}.
          </p>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            Made with <Heart className="h-3 w-3 text-destructive" /> for the Ummah
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
