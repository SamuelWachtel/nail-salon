import { Language } from '../translations';

const LANGUAGE_STORAGE_KEY = 'cursor-nails-language';
const LANGUAGE_TIMESTAMP_KEY = 'cursor-nails-language-timestamp';

export const languageUtils = {
  // Check if localStorage is available
  isLocalStorageAvailable: (): boolean => {
    try {
      const test = '__localStorage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch {
      return false;
    }
  },

  // Save language to localStorage
  saveLanguage: (language: Language): boolean => {
    if (!languageUtils.isLocalStorageAvailable()) {
      console.warn('localStorage is not available, cannot save language preference');
      return false;
    }

    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
      localStorage.setItem(LANGUAGE_TIMESTAMP_KEY, new Date().toISOString());
      return true;
    } catch (error) {
      console.warn('Failed to save language to localStorage:', error);
      return false;
    }
  },

  // Load language from localStorage
  loadLanguage: (): Language | null => {
    if (!languageUtils.isLocalStorageAvailable()) {
      console.warn('localStorage is not available, cannot load language preference');
      return null;
    }

    try {
      const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY) as Language;
      if (savedLanguage && ['en', 'cs', 'uk'].includes(savedLanguage)) {
        return savedLanguage;
      }
      return null;
    } catch (error) {
      console.warn('Failed to load language from localStorage:', error);
      return null;
    }
  },

  // Get browser language
  getBrowserLanguage: (): Language => {
    try {
      // Get the primary language from navigator.languages or navigator.language
      const browserLang = (navigator.languages && navigator.languages[0]) || navigator.language;
      const primaryLang = browserLang.split('-')[0].toLowerCase();
      
      // Map common language codes to our supported languages
      if (primaryLang === 'cs' || primaryLang === 'cz') return 'cs';
      if (primaryLang === 'uk' || primaryLang === 'ua') return 'uk';
      
      // Default to English for all other languages
      return 'en';
    } catch (error) {
      console.warn('Failed to detect browser language:', error);
      return 'en';
    }
  },

  // Get language info for debugging
  getLanguageInfo: () => {
    try {
      return {
        savedLanguage: languageUtils.isLocalStorageAvailable() ? localStorage.getItem(LANGUAGE_STORAGE_KEY) : null,
        timestamp: languageUtils.isLocalStorageAvailable() ? localStorage.getItem(LANGUAGE_TIMESTAMP_KEY) : null,
        browserLanguage: navigator.language,
        browserLanguages: navigator.languages,
        availableLanguages: ['en', 'cs', 'uk'],
        localStorageAvailable: languageUtils.isLocalStorageAvailable(),
        userAgent: navigator.userAgent
      };
    } catch (error) {
      return {
        error: error instanceof Error ? error.message : 'Unknown error',
        localStorageAvailable: false
      };
    }
  },

  // Clear language data (useful for testing)
  clearLanguageData: (): boolean => {
    if (!languageUtils.isLocalStorageAvailable()) {
      return false;
    }

    try {
      localStorage.removeItem(LANGUAGE_STORAGE_KEY);
      localStorage.removeItem(LANGUAGE_TIMESTAMP_KEY);
      return true;
    } catch (error) {
      console.warn('Failed to clear language data:', error);
      return false;
    }
  },

  // Validate language code
  isValidLanguage: (language: string): language is Language => {
    return ['en', 'cs', 'uk'].includes(language);
  }
};
