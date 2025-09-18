// admin-blog/frontend/src/components/Menu/Menu.jsx
// Menu component displaying article thumbnails and add button
// Does NOT handle drag and drop or bulk operations

import React from 'react';
import './Menu.css';

const Menu = ({ articles, selectedArticleId, onArticleSelect, onNewArticle, onSyncData, isLoading }) => {
  return (
    <div className="menu">
      <div className="menu__header">
        <h2 className="menu__title">Články</h2>
        <button
          className="menu__sync-button"
          onClick={onSyncData}
          disabled={isLoading}
        >
          {isLoading ? 'Synchronizuji...' : 'Synchronizovat data'}
        </button>
      </div>

      <div className="menu__items">
        {/* Add new article button */}
        <div
          className="menu__item menu__item--add"
          onClick={onNewArticle}
        >
          <div className="menu__add-icon">+</div>
          <span className="menu__add-text">Nový článek</span>
        </div>

        {/* Existing articles */}
        {articles.map(article => (
          <div
            key={article.id}
            className={`menu__item ${selectedArticleId === article.id ? 'menu__item--active' : ''}`}
            onClick={() => onArticleSelect(article)}
          >
            <div className="menu__item-content">
              <h3 className="menu__item-title">{article.title}</h3>
              <p className="menu__item-date">{article.date}</p>
              <p className="menu__item-description">{article.description}</p>
              <div className="menu__item-tags">
                {article.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="menu__item-tag">{tag}</span>
                ))}
                {article.tags.length > 3 && <span className="menu__item-tag">+{article.tags.length - 3}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;