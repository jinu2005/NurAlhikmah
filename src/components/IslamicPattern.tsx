import React from 'react';

const IslamicPattern = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {/* Rotating geometric elements */}
    <svg className="absolute -top-20 -right-20 w-80 h-80 opacity-[0.04] animate-spin-slow" viewBox="0 0 200 200">
      <polygon points="100,10 190,60 190,140 100,190 10,140 10,60" fill="none" stroke="currentColor" strokeWidth="1" className="text-gold" />
      <polygon points="100,30 170,65 170,135 100,170 30,135 30,65" fill="none" stroke="currentColor" strokeWidth="1" className="text-gold" />
      <polygon points="100,50 150,70 150,130 100,150 50,130 50,70" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-gold" />
    </svg>
    <svg className="absolute -bottom-16 -left-16 w-64 h-64 opacity-[0.04] animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '30s' }} viewBox="0 0 200 200">
      <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-gold" />
      <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-gold" />
      <path d="M100 10 L100 190 M10 100 L190 100 M30 30 L170 170 M170 30 L30 170" stroke="currentColor" strokeWidth="0.3" className="text-gold" />
    </svg>
    <svg className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 opacity-[0.02] animate-pulse-gold" viewBox="0 0 200 200">
      <path d="M100 0 L118 82 L200 100 L118 118 L100 200 L82 118 L0 100 L82 82 Z" fill="currentColor" className="text-gold" />
    </svg>
  </div>
);

export default IslamicPattern;
