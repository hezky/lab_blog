// admin-blog/frontend/src/components/Preview/Preview.jsx
// Preview component for displaying article content
// Does NOT handle syntax highlighting or advanced markdown features

import React from 'react';
import './Preview.css';

const Preview = ({ article, formData, onDelete }) => {
  // Use form data if editing, otherwise use article data
  const data = formData || article;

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
          <h2>Žádný článek není vybrán</h2>
          <p>Vyberte existující článek ze seznamu nebo vytvořte nový.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="preview">
      <div className="preview__header">
        <h2 className="preview__title">Náhled</h2>
        {article && (
          <button
            className="preview__delete-button"
            onClick={() => onDelete && onDelete(article.id)}
          >
            Smazat článek
          </button>
        )}
      </div>

      <div className="preview__content">
        <article className="preview__article">
          {/* Article header */}
          <header className="preview__article-header">
            <h1 className="preview__article-title">
              {data.title}
            </h1>
            {data.date && (
              <time className="preview__article-date">
                {new Date(data.date).toLocaleDateString('cs-CZ')}
              </time>
            )}
            <p className="preview__article-description">
              {data.description}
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
                  📁 {data.category}
                </span>
              )}
            </div>

            {/* Tags */}
            {data.tags && data.tags.length > 0 && (
              <div className="preview__tags">
                {data.tags.map((tag, index) => (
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
                __html: formatMarkdown(data.markdown)
              }}
            />
          </div>
        </article>
      </div>
    </div>
  );
};

export default Preview;