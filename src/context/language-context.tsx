'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { translations } from '@/lib/translations';

export type Language = 
  | 'EN' | 'ID' | 'ZH' | 'ES' | 'FR' | 'JA' | 'DE' | 'AR' | 'RU' | 'KO' | 'IT' | 'PT'
  | 'HI' | 'TR' | 'VI' | 'TH' | 'NL' | 'SV' | 'PL' | 'MS' | 'UK' | 'EL';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations.EN;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Deep merge utility to ensure fallback to EN for missing keys in other languages
function deepMerge(target: any, source: any) {
  const output = { ...target };
  if (source && typeof source === 'object') {
    Object.keys(source).forEach(key => {
      if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
        output[key] = deepMerge(target[key] || {}, source[key]);
      } else {
        output[key] = source[key];
      }
    });
  }
  return output;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('EN');

  useEffect(() => {
    const storedLanguage = localStorage.getItem('language') as Language | null;
    if (storedLanguage && storedLanguage in translations) {
      setLanguage(storedLanguage);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  // Merging selected language with EN to prevent runtime errors on missing keys
  const t = deepMerge(translations.EN, (translations as any)[language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
