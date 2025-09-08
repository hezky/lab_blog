// src/pages/HomePage/HomePage.jsx
// Home page component displaying article list with hero section
// Does NOT handle article creation or user authentication

import React, { useEffect, useState } from 'react';
import { FormattedMessage } from 'react-intl';
import ArticleList from '../../components/ArticleList/ArticleList';
import { fetchArticles } from '../../services/articles';
import './HomePage.css';

const HomePage = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadArticles = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchArticles();
        setArticles(data);
      } catch (err) {
        setError(err.message || 'Nepodařilo se načíst články');
      } finally {
        setLoading(false);
      }
    };

    loadArticles();
    
    // Reload articles when language changes
    const handleLanguageChange = () => {
      loadArticles();
    };
    
    window.addEventListener('languageChange', handleLanguageChange);
    
    return () => {
      window.removeEventListener('languageChange', handleLanguageChange);
    };
  }, []);

  return (
    <div className="home-page">
      <section className="home-page__hero">
        <div className="container">
          <h1 className="home-page__title">
            <FormattedMessage id="app.title" />
          </h1>
          <p className="home-page__subtitle">
            <FormattedMessage id="app.subtitle" />
          </p>
          
          {/* Decorative SVG */}
          <div className="home-page__decoration">
            <svg 
              width="400" 
              height="300" 
              viewBox="0 0 400 300" 
              className="home-page__svg"
              role="img"
              aria-label="Dekorativní animovaná grafika blogu s geometrickými tvary v barvách značky"
            >
              <defs>
                {/* Gradients */}
                <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#EF8354" stopOpacity="1" />
                  <stop offset="50%" stopColor="#F7464E" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#4F5D75" stopOpacity="0.6" />
                </linearGradient>
                <linearGradient id="gradient2" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#2D3142" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#BFC0C0" stopOpacity="0.3" />
                </linearGradient>
                <radialGradient id="gradient3">
                  <stop offset="0%" stopColor="#EF8354" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#EF8354" stopOpacity="0" />
                </radialGradient>
                {/* Filter for glow effect */}
                <filter id="glow">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              
              {/* Background floating circles */}
              <circle cx="80" cy="80" r="40" fill="url(#gradient3)" opacity="0.3">
                <animate attributeName="r" values="40;45;40" dur="4s" repeatCount="indefinite" />
              </circle>
              <circle cx="320" cy="220" r="35" fill="url(#gradient3)" opacity="0.3">
                <animate attributeName="r" values="35;40;35" dur="3s" repeatCount="indefinite" />
              </circle>
              
              {/* Main geometric composition */}
              <g transform="translate(200, 150)">
                {/* Central hexagon */}
                <polygon 
                  points="-50,-30 -50,30 0,60 50,30 50,-30 0,-60" 
                  fill="none" 
                  stroke="url(#gradient1)" 
                  strokeWidth="2"
                  opacity="0.8"
                  filter="url(#glow)"
                >
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0 0 0"
                    to="360 0 0"
                    dur="60s"
                    repeatCount="indefinite"
                  />
                </polygon>
                
                {/* Inner triangle */}
                <polygon 
                  points="0,-30 -26,15 26,15" 
                  fill="url(#gradient2)" 
                  opacity="0.6"
                >
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0 0 0"
                    to="-360 0 0"
                    dur="45s"
                    repeatCount="indefinite"
                  />
                </polygon>
              </g>
              
              {/* Orbital circles */}
              <g transform="translate(200, 150)">
                <circle cx="0" cy="-80" r="8" fill="#EF8354">
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0 0 0"
                    to="360 0 0"
                    dur="20s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle cx="80" cy="0" r="6" fill="#4F5D75">
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0 0 0"
                    to="360 0 0"
                    dur="15s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle cx="-60" cy="40" r="5" fill="#2D3142">
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0 0 0"
                    to="-360 0 0"
                    dur="25s"
                    repeatCount="indefinite"
                  />
                </circle>
              </g>
              
              {/* Connecting lines with animation */}
              <g opacity="0.4">
                <line x1="50" y1="50" x2="150" y2="100" stroke="#4F5D75" strokeWidth="1">
                  <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3s" repeatCount="indefinite" />
                </line>
                <line x1="250" y1="100" x2="350" y2="50" stroke="#EF8354" strokeWidth="1">
                  <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3s" begin="1s" repeatCount="indefinite" />
                </line>
                <line x1="150" y1="200" x2="250" y2="200" stroke="#2D3142" strokeWidth="1">
                  <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3s" begin="2s" repeatCount="indefinite" />
                </line>
              </g>
              
              {/* Decorative dots pattern */}
              <g opacity="0.6">
                <circle cx="50" cy="250" r="2" fill="#BFC0C0">
                  <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx="70" cy="250" r="2" fill="#BFC0C0">
                  <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" begin="0.2s" repeatCount="indefinite" />
                </circle>
                <circle cx="90" cy="250" r="2" fill="#BFC0C0">
                  <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" begin="0.4s" repeatCount="indefinite" />
                </circle>
                <circle cx="110" cy="250" r="2" fill="#BFC0C0">
                  <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" begin="0.6s" repeatCount="indefinite" />
                </circle>
                <circle cx="130" cy="250" r="2" fill="#BFC0C0">
                  <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" begin="0.8s" repeatCount="indefinite" />
                </circle>
              </g>
              
              {/* Abstract wave */}
              <path 
                d="M0 280 Q100 260 200 280 T400 280" 
                stroke="url(#gradient1)" 
                strokeWidth="2" 
                fill="none" 
                opacity="0.5"
                strokeLinecap="round"
              >
                <animate attributeName="d" 
                  values="M0 280 Q100 260 200 280 T400 280;
                          M0 280 Q100 290 200 280 T400 280;
                          M0 280 Q100 260 200 280 T400 280" 
                  dur="6s" 
                  repeatCount="indefinite" />
              </path>
            </svg>
          </div>
        </div>
      </section>

      <section className="home-page__articles">
        <div className="container">
          <h2 className="home-page__section-title">
            <FormattedMessage id="home.latestArticles" />
          </h2>
          <ArticleList 
            articles={articles}
            loading={loading}
            error={error}
          />
        </div>
      </section>
    </div>
  );
};

export default HomePage;