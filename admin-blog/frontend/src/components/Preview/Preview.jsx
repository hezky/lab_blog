// admin-blog/frontend/src/components/Preview/Preview.jsx
// Preview component for displaying article content with internationalization
// Does NOT handle syntax highlighting or advanced markdown features

import React from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import './Preview.css';

const Preview = ({ article, formData, onDelete }) => {
  const intl = useIntl();
  const locale = intl.locale;

  // Use form data if editing, otherwise use article data
  const data = formData || article;

  // Get localized content based on current language
  const getLocalizedContent = (data) => {
    if (!data) return null;

    if (locale === 'cs') {
      return {
        title: data.title,
        description: data.description,
        markdown: data.markdown,
        tags: data.tags,
        category: data.category
      };
    } else {
      return {
        title: data.title_en || data['title.en'] || data.title,
        description: data.description_en || data['description.en'] || data.description,
        markdown: data.markdown_en || data['markdown.en'] || data.markdown,
        tags: data.tags_en || data['tags.en'] || data.tags,
        category: data.category_en || data['category.en'] || data.category
      };
    }
  };

  const localizedData = React.useMemo(() => {
    return getLocalizedContent(data);
  }, [data, locale]);

  const formatMarkdown = (markdown) => {
    if (!markdown) return '';

    // Simple markdown to HTML conversion
    let html = markdown
      // Headers
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      // Bold and italic
      .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/gim, '<em>$1</em>')
      // Links
      .replace(/\[([^\]]+)\]\(([^)]+)\)/gim, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
      // Code blocks
      .replace(/```([\s\S]*?)```/gim, '<pre><code>$1</code></pre>')
      // Inline code
      .replace(/`([^`]+)`/gim, '<code>$1</code>')
      // Line breaks
      .replace(/\n\n/gim, '</p><p>')
      .replace(/\n/gim, '<br/>');

    return `<p>${html}</p>`;
  };

  if (!data) {
    return (
      <div className="preview preview--empty">
        <div className="preview__empty-state">
          <h2><FormattedMessage id="preview.title" /></h2>
          <p><FormattedMessage id="preview.selectArticle" /> <FormattedMessage id="preview.createNew" /></p>
        </div>
      </div>
    );
  }

  return (
    <div className="preview">
      <div className="preview__header">
        <h2 className="preview__title"><FormattedMessage id="preview.title" /></h2>
        {article && (
          <button
            className="preview__delete-button"
            onClick={() => onDelete && onDelete(article.id)}
          >
            <FormattedMessage id="preview.delete" />
          </button>
        )}
      </div>

      <div className="preview__content">
        <article className="preview__article">
          {/* Article header */}
          <header className="preview__article-header">
            <h1 className="preview__article-title">
              {localizedData?.title}
            </h1>
            {data.date && (
              <time className="preview__article-date">
                {new Date(data.date).toLocaleDateString('cs-CZ')}
              </time>
            )}
            <p className="preview__article-description">
              {localizedData?.description}
            </p>

            {/* Metadata */}
            <div className="preview__article-meta">
              {data.metadata?.readingTime && (
                <span className="preview__reading-time">
                  📖 {data.metadata.readingTime}
                </span>
              )}
              {data.category && (
                <span className="preview__category">
                  📁 {localizedData?.category}
                </span>
              )}
            </div>

            {/* Tags */}
            {localizedData?.tags && localizedData.tags.length > 0 && (
              <div className="preview__tags">
                {localizedData.tags.map((tag, index) => (
                  <span key={index} className="preview__tag">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          {/* Article content */}
          <div className="preview__article-content">
            <div
              dangerouslySetInnerHTML={{
                __html: formatMarkdown(localizedData?.markdown)
              }}
            />
          </div>
        </article>
      </div>
    </div>
  );
};

export default Preview;