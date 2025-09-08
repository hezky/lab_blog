// src/components/ArticleCard/ArticleCard.jsx
// Card component for displaying article preview
// Does NOT handle article editing or deletion

import React from 'react';
import { Link } from 'react-router-dom';
import { FormattedMessage, useIntl } from 'react-intl';
import './ArticleCard.css';

const ArticleCard = ({ article }) => {
  const intl = useIntl();
  
  // Format date based on current locale
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(intl.locale === 'cs' ? 'cs-CZ' : 'en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <article className="article-card">
      <Link to={`/post/${article.id}`} className="article-card__link">
        <div className="article-card__content">
          <h2 className="article-card__title">{article.title}</h2>
          <time className="article-card__date" dateTime={article.date}>
            {formatDate(article.date)}
          </time>
          {article.description && (
            <p className="article-card__excerpt">{article.description}</p>
          )}
        </div>
        <div className="article-card__footer">
          <span className="article-card__read-more">
            <FormattedMessage id="article.readMore" /> →
          </span>
        </div>
      </Link>
    </article>
  );
};

export default ArticleCard;