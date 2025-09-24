// src/components/Header/Header.jsx
// Main header component with blog title and navigation
// Does NOT handle authentication or user-specific features

import React from 'react';
import { Link } from 'react-router-dom';
import { FormattedMessage } from 'react-intl';
import LanguageSwitcher from '../LanguageSwitcher/LanguageSwitcher';
import './Header.css';

const Header = () => {

  return (
    <header className="header">
      <div className="container">
        <div className="header__inner">
          <Link to="/" className="header__logo">
            <h1 className="header__title">
              <FormattedMessage id="app.title" />
            </h1>
          </Link>
          <nav className="header__nav" aria-label="Hlavní navigace">
            <Link to="/" className="header__nav-link header__nav-link--active">
              <FormattedMessage id="nav.articles" />
            </Link>
            <LanguageSwitcher />
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;