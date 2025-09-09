// src/App.jsx
// Main application component with routing
// Does NOT handle authentication or protected routes

import React, { lazy, Suspense, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { IntlProvider } from 'react-intl';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import StyleSwitcher from './components/StyleSwitcher/StyleSwitcher';
import messagesEn from './locales/en.json';
import messagesCs from './locales/cs.json';
import './styles/global.css';
import './App.css';

// Lazy load pages for better performance
const HomePage = lazy(() => import('./pages/HomePage/HomePage'));
const ArticlePage = lazy(() => import('./pages/ArticlePage/ArticlePage'));
const AdminPage = lazy(() => import('./pages/AdminPage/AdminPage'));

// Loading component
const PageLoader = () => {
  const locale = localStorage.getItem('selectedLanguage') || 'en';
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '400px',
      fontSize: '1.2rem',
      color: '#4F5D75'
    }}>
      {locale === 'cs' ? 'Načítání...' : 'Loading...'}
    </div>
  );
};

const messages = {
  en: messagesEn,
  cs: messagesCs
};

function App() {
  const [locale, setLocale] = useState(() => {
    return localStorage.getItem('selectedLanguage') || 'en';
  });

  useEffect(() => {
    // Listen for language changes
    const handleStorageChange = () => {
      const newLocale = localStorage.getItem('selectedLanguage') || 'en';
      setLocale(newLocale);
    };

    window.addEventListener('storage', handleStorageChange);
    // Custom event for same-tab changes
    window.addEventListener('languageChange', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('languageChange', handleStorageChange);
    };
  }, []);

  return (
    <IntlProvider locale={locale} messages={messages[locale]}>
      <Router>
      <div className="app">
        <StyleSwitcher />
        
        {/* Geometric background shapes */}
        <div className="geometric-bg">
          <div className="geometric-shape geometric-shape--circle"></div>
          <div className="geometric-shape geometric-shape--triangle"></div>
          <div className="geometric-shape geometric-shape--square"></div>
        </div>
        
        <Header />
        
        <main className="app__main">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/post/:slug" element={<ArticlePage />} />
              <Route path="/admin" element={<AdminPage />} />
            </Routes>
          </Suspense>
        </main>
        
        <Footer />
      </div>
      </Router>
    </IntlProvider>
  );
}

export default App
