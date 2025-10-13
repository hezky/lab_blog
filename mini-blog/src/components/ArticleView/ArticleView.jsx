// src/components/ArticleView/ArticleView.jsx  
// Component for displaying full article content from Markdown
// Does NOT handle article editing or comments

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FormattedMessage, useIntl } from 'react-intl';
import { remark } from 'remark';
import html from 'remark-html';
import remarkGfm from 'remark-gfm';
import DOMPurify from 'dompurify';
import Prism from 'prismjs';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-python';
import './ArticleView.css';
import '../../styles/prism-themes.css';

const ArticleView = ({ fetchArticle }) => {
  const { slug } = useParams();
  const intl = useIntl();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadArticle = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchArticle(slug);

        // Get markdown content based on current locale
        const markdownContent = intl.locale === 'en'
          ? (data['markdown.en'] || data.markdown || '')
          : (data.markdown || '');

        // Process markdown to HTML with GFM support (tables, strikethrough, etc.)
        const processedContent = await remark()
          .use(remarkGfm)
          .use(html)
          .process(markdownContent);

        // Sanitize HTML
        const sanitizedContent = DOMPurify.sanitize(processedContent.toString());

        setArticle({
          ...data,
          htmlContent: sanitizedContent
        });
      } catch (err) {
        setError(err.message || intl.formatMessage({ id: 'error.loadFailed' }));
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      loadArticle();
    }
  }, [slug, fetchArticle, intl.locale]);

  // Highlight code blocks after article is loaded
  useEffect(() => {
    if (article) {
      // Small delay to ensure DOM is updated
      setTimeout(() => {
        Prism.highlightAll();
      }, 10);
    }
  }, [article]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(intl.locale === 'cs' ? 'cs-CZ' : 'en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="article-view article-view--loading">
        <div className="article-view__skeleton">
          <div className="skeleton" style={{ height: '60px', marginBottom: '20px' }}></div>
          <div className="skeleton" style={{ height: '20px', width: '200px', marginBottom: '30px' }}></div>
          <div className="skeleton" style={{ height: '400px' }}></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="article-view article-view--error">
        <div className="article-view__error">
          <h2><FormattedMessage id="article.notFound" /></h2>
          <p>{error}</p>
          <Link to="/" className="article-view__back-link">
            <FormattedMessage id="article.backToList" />
          </Link>
        </div>
      </div>
    );
  }

  if (!article) {
    return null;
  }

  // Get title based on current locale
  const getTitle = () => {
    return intl.locale === 'en'
      ? (article['title.en'] || article.title)
      : article.title;
  };

  return (
    <article className="article-view">
      <header className="article-view__header">
        <Link to="/" className="article-view__back-link">
          <FormattedMessage id="article.backToList" />
        </Link>
        <h1 className="article-view__title">{getTitle()}</h1>
        <time className="article-view__date" dateTime={article.date}>
          {formatDate(article.date)}
        </time>
      </header>

      <div
        className="article-view__content"
        dangerouslySetInnerHTML={{ __html: article.htmlContent }}
      />
    </article>
  );
};

export default ArticleView;