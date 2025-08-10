import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { Language, languages, translations } from '../translations';
import { languageUtils } from '../utils/languageUtils';

interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
  languages: typeof languages;
  isLoading: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');
  const [isLoading, setIsLoading] = useState(true);

  // Load language from localStorage on component mount
  useEffect(() => {
    const loadInitialLanguage = () => {
      try {
        const savedLanguage = languageUtils.loadLanguage();
        
        if (savedLanguage) {
          setCurrentLanguage(savedLanguage);
        } else {
          // Try to detect browser language
          const browserLanguage = languageUtils.getBrowserLanguage();
          setCurrentLanguage(browserLanguage);
        }
      } catch (error) {
        console.warn('Failed to load language:', error);
        // Fallback to browser language detection
        const browserLanguage = languageUtils.getBrowserLanguage();
        setCurrentLanguage(browserLanguage);
      } finally {
        setIsLoading(false);
      }
    };

    loadInitialLanguage();
  }, []);

  // Save language to localStorage when it changes
  useEffect(() => {
    if (!isLoading) {
      try {
        languageUtils.saveLanguage(currentLanguage);
      } catch (error) {
        console.warn('Failed to save language:', error);
      }
    }
  }, [currentLanguage, isLoading]);

  const setLanguage = useCallback((language: Language) => {
    if (languages[language]) {
      setCurrentLanguage(language);
    } else {
      console.warn(`Invalid language: ${language}`);
    }
  }, []);

  const t = useCallback((key: string): string => {
    const translation = translations[key];
    if (!translation) {
      console.warn(`Translation key not found: ${key}`);
      return key;
    }
    return translation[currentLanguage] || translation.en || key;
  }, [currentLanguage]);

  const value: LanguageContextType = {
    currentLanguage,
    setLanguage,
    t,
    languages,
    isLoading
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
