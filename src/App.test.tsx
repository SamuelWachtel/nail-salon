import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

// Mock the LanguageContext to avoid routing issues in tests
jest.mock('./contexts/LanguageContext', () => ({
  LanguageProvider: ({ children }: { children: React.ReactNode }) => <div data-testid="language-provider">{children}</div>,
  useLanguage: () => ({
    currentLanguage: 'en',
    setLanguage: jest.fn(),
    t: (key: string) => key,
    languages: { en: { code: 'en', name: 'English', flag: '🇺🇸' } },
    isLoading: false
  })
}));

test('renders app with language provider', () => {
  render(<App />);
  
  // Check if language provider is present
  expect(screen.getByTestId('language-provider')).toBeInTheDocument();
});

test('renders app structure', () => {
  render(<App />);
  
  // Check if the app container is present
  expect(screen.getByRole('main') || screen.getByTestId('app-container')).toBeInTheDocument();
});

test('app has proper structure', () => {
  render(<App />);
  
  // Check if the app has the expected class
  const appElement = screen.getByTestId('language-provider').parentElement;
  expect(appElement).toHaveClass('App');
});
