// src/components/StyleSwitcher/StyleSwitcher.jsx
// Style switcher component with 3 theme options
// Persists theme selection in localStorage

import React, { useState, useEffect } from 'react';
import './StyleSwitcher.css';

const StyleSwitcher = () => {
  // Load saved theme from localStorage or default to 'modern'
  const [activeTheme, setActiveTheme] = useState(() => {
    const savedTheme = localStorage.getItem('selectedTheme');
    return savedTheme || 'modern';
  });

  const themes = [
    { id: 'modern', name: 'Modern', color: '#FF6B35' },
    { id: 'dark', name: 'Dark', color: '#4a4a4a' },
    { id: 'gradient', name: 'Neon', color: '#00D9FF' }
  ];

  useEffect(() => {
    // Remove all theme classes
    document.body.classList.remove('theme-modern', 'theme-dark', 'theme-gradient');
    // Add active theme class
    document.body.classList.add(`theme-${activeTheme}`);
    // Save to localStorage
    localStorage.setItem('selectedTheme', activeTheme);
    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent('themeChanged', { detail: activeTheme }));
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
            aria-label={`Switch to ${theme.name} theme`}
            title={theme.name}
          />
        ))}
      </div>
    </div>
  );
};

export default StyleSwitcher;