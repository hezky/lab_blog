// admin-blog/frontend/src/components/LanguageSwitcher/LanguageSwitcher.jsx
// Language switcher component with flag icons for admin interface
// Does NOT handle form language switching or complex internationalization

import React, { useState, useEffect } from 'react';
import './LanguageSwitcher.css';

const LanguageSwitcher = () => {
  const [currentLanguage, setCurrentLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem('selectedLanguage');
    return savedLanguage || 'en';
  });

  useEffect(() => {
    localStorage.setItem('selectedLanguage', currentLanguage);
    document.documentElement.lang = currentLanguage;
    window.dispatchEvent(new Event('languageChange'));
  }, [currentLanguage]);

  const toggleLanguage = () => {
    setCurrentLanguage(prev => prev === 'en' ? 'cs' : 'en');
  };

  const CzechFlag = () => (
    <svg viewBox="0 0 900 600" className="language-switcher__flag">
      <rect width="900" height="600" fill="#d7141a"/>
      <rect width="900" height="300" fill="#fff"/>
      <path d="M 0,0 L 450,300 L 0,600 Z" fill="#11457e"/>
    </svg>
  );

  const UKFlag = () => (
    <svg viewBox="0 0 60 30" className="language-switcher__flag">
      <clipPath id="uk-clip">
        <rect width="60" height="30"/>
      </clipPath>
      <g clipPath="url(#uk-clip)">
        <rect width="60" height="30" fill="#012169"/>
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6"/>
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="4" clipPath="url(#uk-clip)"/>
        <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10"/>
        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6"/>
      </g>
    </svg>
  );

  return (
    <button
      className="language-switcher"
      onClick={toggleLanguage}
      aria-label={`Switch to ${currentLanguage === 'en' ? 'Czech' : 'English'}`}
      title={currentLanguage === 'en' ? 'Přepnout do češtiny' : 'Switch to English'}
    >
      <div className={`language-switcher__flag-container ${currentLanguage === 'cs' ? 'language-switcher__flag-container--active' : ''}`}>
        {currentLanguage === 'en' ? <UKFlag /> : <CzechFlag />}
      </div>
      <span className="language-switcher__code">
        {currentLanguage.toUpperCase()}
      </span>
    </button>
  );
};

export default LanguageSwitcher;