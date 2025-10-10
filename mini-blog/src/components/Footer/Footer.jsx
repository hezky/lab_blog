// src/components/Footer/Footer.jsx
// Footer component with copyright and basic info
// Does NOT handle newsletter subscription or social media links

import React from 'react';
import { FormattedMessage } from 'react-intl';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__content">
          <div className="footer__info">
            <h3 className="footer__title">
              <FormattedMessage id="app.title" />
            </h3>
            <p className="footer__description">
              <FormattedMessage id="footer.description" />
            </p>
          </div>
          
          <div className="footer__copyright">
            <p className="footer__copyright-text">
              <FormattedMessage
                id="footer.copyright"
                values={{ year: currentYear }}
              />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;