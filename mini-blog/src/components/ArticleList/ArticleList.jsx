// src/components/ArticleList/ArticleList.jsx
// List component for displaying multiple article cards
// Does NOT handle pagination or infinite scroll

import React from 'react';
import ArticleCard from '../ArticleCard/ArticleCard';
import './ArticleList.css';

const ArticleList = ({ articles, loading, error }) => {
  if (loading) {
    return (
      <div className="article-list article-list--loading">
        {[...Array(6)].map((_, index) => (
          <div key={index} className="article-list__skeleton">
            <div className="skeleton" style={{ height: '200px' }}></div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="article-list article-list--error">
        <div className="article-list__error-message">
          <h2>Něco se pokazilo</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!articles || articles.length === 0) {
    return (
      <div className="article-list article-list--empty">
        <div className="article-list__empty-message">
          <h2>Zatím žádné články</h2>
          <p>Brzy zde budou nové články.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="article-list">
      {articles.map((article) => (
        <ArticleCard key={article.slug} article={article} />
      ))}
    </div>
  );
};

export default ArticleList;