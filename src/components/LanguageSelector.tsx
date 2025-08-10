import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Language } from '../translations';

const LanguageSelector: React.FC = () => {
  const { currentLanguage, setLanguage, languages, isLoading } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close dropdown when pressing Escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  const handleLanguageSelect = (languageCode: string) => {
    try {
      setLanguage(languageCode as Language);
      setError(null);
      setIsOpen(false);
    } catch (err) {
      setError(`Failed to set language: ${languageCode}`);
      console.error('Language selection error:', err);
    }
  };

  const currentLang = languages[currentLanguage];

  // Don't render until language is loaded
  if (isLoading) {
    return (
      <div className="language-selector">
        <button className="language-selector-button" disabled aria-label="Loading language selector">
          <span className="language-flag">⏳</span>
          <span className="language-code">...</span>
        </button>
      </div>
    );
  }

  // Show error state if there's an issue
  if (error) {
    return (
      <div className="language-selector">
        <button 
          className="language-selector-button error" 
          onClick={() => setError(null)}
          aria-label="Language selector error, click to retry"
        >
          <span className="language-flag">⚠️</span>
          <span className="language-code">!</span>
        </button>
      </div>
    );
  }

  return (
    <div className="language-selector" ref={dropdownRef}>
      <button
        className="language-selector-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={`Current language: ${currentLang.name}. Click to change language.`}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <span className="language-flag" aria-hidden="true">{currentLang.flag}</span>
        <span className="language-code">{currentLang.code.toUpperCase()}</span>
        <span className="language-arrow" aria-hidden="true">▼</span>
      </button>
      
      {isOpen && (
        <div 
          className="language-dropdown" 
          role="listbox" 
          aria-label="Select language"
        >
          {Object.entries(languages).map(([code, language]) => (
            <button
              key={code}
              className={`language-option ${code === currentLanguage ? 'active' : ''}`}
              onClick={() => handleLanguageSelect(code)}
              role="option"
              aria-selected={code === currentLanguage}
              aria-label={`Select ${language.name}`}
            >
              <span className="language-flag" aria-hidden="true">{language.flag}</span>
              <span className="language-name">{language.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;
