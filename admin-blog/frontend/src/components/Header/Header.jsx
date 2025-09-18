// admin-blog/frontend/src/components/Header/Header.jsx
// Admin header component with blog title and language switcher
// Does NOT handle authentication or user-specific features

import React from 'react';
import LanguageSwitcher from '../LanguageSwitcher/LanguageSwitcher';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header__inner">
          <div className="header__logo">
            <h1 className="header__title">
              Admin Blog
            </h1>
          </div>
          <nav className="header__nav" aria-label="Administrace">
            <LanguageSwitcher />
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;