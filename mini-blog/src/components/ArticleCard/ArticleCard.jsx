// src/components/ArticleCard/ArticleCard.jsx
// Card component for displaying article preview
// Does NOT handle article editing or deletion

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useIntl } from 'react-intl';
import { BookOpenText, Binoculars } from 'lucide-react';
import './ArticleCard.css';

const ArticleCard = ({ article }) => {
  const intl = useIntl();
  const [categories, setCategories] = useState([]);

  // Load categories
  useEffect(() => {
    fetch('/data/categories.json')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error('Failed to load categories:', err));
  }, []);

  // Format date based on current locale
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(intl.locale === 'cs' ? 'cs-CZ' : 'en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  // Get repository URL
  const getRepoUrl = (repo) => {
    if (!repo) return null;
    // If repo starts with http, use it as is
    if (repo.startsWith('http://') || repo.startsWith('https://')) {
      return repo;
    }
    // Otherwise, prepend the base URL
    return `https://hezky.github.io/repos/${repo}`;
  };

  // Get category details by code
  const getCategoryByCode = (code) => {
    return categories.find(cat => cat.code === code);
  };

  const repoUrl = getRepoUrl(article.metadata?.repo);
  const category = article.category ? getCategoryByCode(article.category) : null;

  // Get title and description based on current locale
  const getTitle = () => {
    return intl.locale === 'en'
      ? (article['title.en'] || article.title)
      : article.title;
  };

  const getDescription = () => {
    return intl.locale === 'en'
      ? (article['description.en'] || article.description)
      : article.description;
  };

  return (
    <article className="article-card">
      <Link to={`/post/${article.id}`} className="article-card__link">
        <div className="article-card__content">
          <h2 className="article-card__title">{getTitle()}</h2>
          <time className="article-card__date" dateTime={article.date}>
            {formatDate(article.date)}
          </time>
          {getDescription() && (
            <p className="article-card__excerpt">{getDescription()}</p>
          )}
        </div>
      </Link>
      <div className="article-card__footer">
        <div className="article-card__footer-left">
          <Link to={`/post/${article.id}`} className="article-card__read-more">
            <BookOpenText size={18} />
          </Link>
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="article-card__repo-link"
              onClick={(e) => e.stopPropagation()}
            >
              <Binoculars size={18} />
            </a>
          )}
        </div>
        <div
          className="article-card__category-badge"
          style={{
            backgroundColor: category ? category.colors.background : '#9E9E9E',
            color: category ? category.colors.text : '#FFFFFF',
            borderColor: category ? category.colors.border : '#9E9E9E'
          }}
          title={category ? (category.label[intl.locale] || category.label.cs) : 'Bez kategorie'}
        >
          {category ? category.code : '?'}
        </div>
      </div>
    </article>
  );
};

export default ArticleCard;