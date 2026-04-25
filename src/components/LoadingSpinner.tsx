import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

const LoadingSpinner = ({ message }: { message?: string }) => {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="h-12 w-12 rounded-full border-4 border-muted border-t-gold animate-spin" />
      <p className="text-muted-foreground text-sm">{message || t('common.loading')}</p>
    </div>
  );
};

export default LoadingSpinner;
