// admin-blog/frontend/src/components/StyleSwitcher/StyleSwitcher.jsx
// Style switcher component with 3 theme options for admin interface
// Persists theme selection in localStorage

import React, { useState, useEffect } from 'react';
import './StyleSwitcher.css';

const StyleSwitcher = () => {
  const [activeTheme, setActiveTheme] = useState(() => {
    const savedTheme = localStorage.getItem('adminSelectedTheme');
    return savedTheme || 'modern';
  });

  const themes = [
    { id: 'modern', name: 'Modern', color: '#FF6B35' },
    { id: 'dark', name: 'Dark', color: '#4a4a4a' },
    { id: 'gradient', name: 'Neon', color: '#00D9FF' }
  ];

  useEffect(() => {
    document.body.classList.remove('theme-modern', 'theme-dark', 'theme-gradient');
    document.body.classList.add(`theme-${activeTheme}`);
    localStorage.setItem('adminSelectedTheme', activeTheme);
  }, [activeTheme]);

  return (
    <div className="style-switcher">
      <div className="style-switcher__container">
        {themes.map((theme) => (
          <button
            key={theme.id}
            className={`style-switcher__dot ${activeTheme === theme.id ? 'style-switcher__dot--active' : ''}`}
            onClick={() => setActiveTheme(theme.id)}
            style={{ backgroundColor: theme.color }}
            aria-label={`Přepnout na ${theme.name} téma`}
            title={theme.name}
          />
        ))}
      </div>
    </div>
  );
};

export default StyleSwitcher;