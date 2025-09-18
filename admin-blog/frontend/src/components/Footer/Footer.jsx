// admin-blog/frontend/src/components/Footer/Footer.jsx
// Footer component with copyright and basic info
// Does NOT handle newsletter subscription or social media links

import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__content">
          <div className="footer__info">
            <h3 className="footer__title">
              Admin Blog
            </h3>
            <p className="footer__description">
              Administrátorská aplikace pro správu článků
            </p>
          </div>

          <div className="footer__copyright">
            <p className="footer__copyright-text">
              © {currentYear} Admin Blog. Všechna práva vyhrazena.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;