// admin-blog/frontend/src/components/Menu/Menu.jsx
// Menu component displaying article thumbnails and add button with internationalization
// Does NOT handle drag and drop or bulk operations

import React from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import './Menu.css';

const Menu = ({ articles, selectedArticleId, onArticleSelect, onNewArticle, onSyncData, isLoading }) => {
  const intl = useIntl();
  const locale = intl.locale;

  const getLocalizedTitle = (article) => {
    if (locale === 'cs') {
      return article.title;
    } else {
      return article['title.en'] || article.title_en || article.title;
    }
  };

  const getLocalizedDescription = (article) => {
    if (locale === 'cs') {
      return article.description;
    } else {
      return article['description.en'] || article.description_en || article.description;
    }
  };

  const getLocalizedTags = (article) => {
    if (locale === 'cs') {
      return article.tags || [];
    } else {
      return article['tags.en'] || article.tags_en || article.tags || [];
    }
  };

  return (
    <div className="menu">
      <div className="menu__header">
        <h2 className="menu__title"><FormattedMessage id="menu.articles" /></h2>
        <button
          className="menu__sync-button"
          onClick={onSyncData}
          disabled={isLoading}
        >
          {isLoading ? <FormattedMessage id="menu.loading" /> : <FormattedMessage id="menu.syncData" />}
        </button>
      </div>

      <div className="menu__items">
        {/* Add new article button */}
        <div
          className="menu__item menu__item--add"
          onClick={onNewArticle}
        >
          <div className="menu__add-icon">+</div>
          <span className="menu__add-text"><FormattedMessage id="menu.newArticle" /></span>
        </div>

        {/* Existing articles */}
        {articles.map(article => (
          <div
            key={article.id}
            className={`menu__item ${selectedArticleId === article.id ? 'menu__item--active' : ''}`}
            onClick={() => onArticleSelect(article)}
          >
            <div className="menu__item-content">
              <h3 className="menu__item-title">{getLocalizedTitle(article)}</h3>
              <p className="menu__item-date">{article.date}</p>
              <p className="menu__item-description">{getLocalizedDescription(article)}</p>
              <div className="menu__item-tags">
                {getLocalizedTags(article).slice(0, 3).map(tag => (
                  <span key={tag} className="menu__item-tag">{tag}</span>
                ))}
                {getLocalizedTags(article).length > 3 && <span className="menu__item-tag">+{getLocalizedTags(article).length - 3}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;