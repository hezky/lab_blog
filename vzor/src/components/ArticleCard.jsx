// src/components/ArticleCard.jsx
// Article preview card component with image and description
// Does NOT handle article content loading or navigation

import React from 'react'
import { FaCalendar, FaClock, FaTag } from 'react-icons/fa'
import { getCategoryImage } from '../utils/category-images'
import { getLocalizedTitle, getLocalizedDescription } from '../utils/article-localization'
import { useIntl } from 'react-intl'
import { useLocale } from '../contexts/IntlProvider'
import './ArticleCard.less'

const ArticleCard = ({ article, onClick, isNewest = false }) => {
  const intl = useIntl()
  const { locale } = useLocale()
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('cs-CZ', { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric' 
    })
  }

  const getCategoryClass = (category) => {
    return `article-card__category--${category || 'default'}`
  }

  return (
    <article className="article-card" onClick={() => onClick(article)}>
      {isNewest && (
        <span className="article-card__new-badge">NOVÉ</span>
      )}
      <div className="article-card__content">
        <div className="article-card__image-wrapper">
          <img 
            src={getCategoryImage(article.category)} 
            alt={`${article.category || 'article'} illustration`}
            className="article-card__image"
            loading="lazy"
          />
        </div>
        
        <div className="article-card__info">
          <span className={`article-card__category ${getCategoryClass(article.category)}`}>
            {article.category || 'článek'}
          </span>
          
          <h3 className="article-card__title">
            {getLocalizedTitle(article, locale, intl.formatMessage)}
          </h3>
          
          <p className="article-card__description">
            {getLocalizedDescription(article, locale, intl.formatMessage)}
          </p>
          
          <div className="article-card__meta">
            <div className="article-card__meta-item">
              <FaCalendar className="article-card__meta-icon" />
              <time dateTime={article.date}>{formatDate(article.date)}</time>
            </div>
            
            {article.metadata?.readingTime && (
              <div className="article-card__meta-item">
                <FaClock className="article-card__meta-icon" />
                <span>{article.metadata.readingTime}</span>
              </div>
            )}
          </div>
          
          {article.tags && article.tags.length > 0 && (
            <div className="article-card__tags">
              {article.tags.slice(0, 3).map((tag, index) => (
                <span key={index} className="article-card__tag">
                  <FaTag className="article-card__tag-icon" />
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

export default ArticleCard