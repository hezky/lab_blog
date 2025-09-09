// src/components/Footer/Footer.jsx
// Footer component with copyright and basic info
// Does NOT handle newsletter subscription or social media links

import React, { useState } from 'react';
import { FormattedMessage } from 'react-intl';
import { useNavigate } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [secretClicks, setSecretClicks] = useState(0);
  const navigate = useNavigate();

  const handleSecretClick = () => {
    setSecretClicks(prev => prev + 1);
    
    console.log('Secret button clicked!', secretClicks + 1);
    
    // Navigate to admin page after 1 click (immediate activation)
    if (secretClicks + 1 === 1) {
      console.log('Secret sequence completed! Navigating to admin page...');
      navigate('/admin');
      setSecretClicks(0); // Reset counter
    }
  };
  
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
              <span 
                className="footer__secret-trigger"
                onClick={handleSecretClick}
                style={{
                  cursor: 'default',
                  userSelect: 'none',
                  display: 'inline-block',
                  width: '4px',
                  height: '1px',
                  marginLeft: '2px'
                }}
                aria-hidden="true"
              >
                .
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;