// src/components/Footer/Footer.jsx
// Footer component with copyright and basic info
// Does NOT handle newsletter subscription or social media links

import React, { useState } from 'react';
import { FormattedMessage } from 'react-intl';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [secretClicks, setSecretClicks] = useState(0);

  const handleSecretClick = () => {
    setSecretClicks(prev => prev + 1);
    
    // Placeholder for future secret action
    console.log('Secret button clicked!', secretClicks + 1);
    
    // You can add your custom action here later
    // For example: trigger hidden modal, unlock features, etc.
    if (secretClicks + 1 === 5) {
      console.log('Secret sequence completed!');
      // Add your secret action here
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