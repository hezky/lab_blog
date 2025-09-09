// src/pages/AdminPage/AdminPage.jsx
// Admin page for creating new articles
// Secret page accessible only through hidden trigger

import React, { useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { Link } from 'react-router-dom';
import './AdminPage.css';

const AdminPage = () => {
  const intl = useIntl();
  const [formData, setFormData] = useState({
    title: '',
    titleEn: '',
    description: '',
    descriptionEn: '',
    tags: '',
    tagsEn: '',
    category: '',
    categoryEn: '',
    markdown: '',
    markdownEn: '',
    author: '',
    readingTime: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const generateArticleId = () => {
    return `article-${Date.now()}`;
  };

  const formatTags = (tagsString) => {
    return tagsString.split(',').map(tag => tag.trim()).filter(tag => tag);
  };

  const getCurrentDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  const createArticleListItem = (articleId) => {
    return {
      id: articleId,
      title: formData.title,
      "title.en": formData.titleEn,
      date: getCurrentDate(),
      filename: `articles/${articleId}.json`,
      description: formData.description,
      "description.en": formData.descriptionEn,
      tags: formatTags(formData.tags),
      "tags.en": formatTags(formData.tagsEn),
      category: formData.category,
      "category.en": formData.categoryEn,
      metadata: {
        readingTime: formData.readingTime || "5 min"
      }
    };
  };

  const createArticleFile = (articleId) => {
    return {
      id: articleId,
      title: formData.title,
      "title.en": formData.titleEn,
      date: getCurrentDate(),
      description: formData.description,
      "description.en": formData.descriptionEn,
      tags: formatTags(formData.tags),
      "tags.en": formatTags(formData.tagsEn),
      category: formData.category,
      "category.en": formData.categoryEn,
      markdown: formData.markdown,
      "markdown.en": formData.markdownEn,
      metadata: {
        author: formData.author || "Mini Blog Team",
        readingTime: formData.readingTime || "5 min"
      }
    };
  };

  const downloadFile = (content, filename) => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExport = async () => {
    try {
      const articleId = generateArticleId();
      const newArticleItem = createArticleListItem(articleId);
      const newArticleFile = createArticleFile(articleId);

      // Fetch current articles.json
      const response = await fetch('/data/articles.json');
      const currentArticles = await response.json();

      // Add new article to the beginning
      const updatedArticles = [newArticleItem, ...currentArticles];

      // Download both files
      downloadFile(updatedArticles, 'articles.json');
      downloadFile(newArticleFile, `${articleId}.json`);

      // Reset form
      setFormData({
        title: '',
        titleEn: '',
        description: '',
        descriptionEn: '',
        tags: '',
        tagsEn: '',
        category: '',
        categoryEn: '',
        markdown: '',
        markdownEn: '',
        author: '',
        readingTime: ''
      });

      alert(intl.formatMessage({id: 'adminForm.exportSuccess', defaultMessage: 'Soubory byly úspěšně exportovány!'}));

    } catch (error) {
      console.error('Error exporting files:', error);
      alert(intl.formatMessage({id: 'adminForm.exportError', defaultMessage: 'Chyba při exportu souborů!'}));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleExport();
  };


  return (
    <div className="admin-page">
      <div className="container">
        <div className="admin-page__header">
          <h1 className="admin-page__title">
            <FormattedMessage id="adminPage.title" defaultMessage="Admin Panel - Přidat nový článek" />
          </h1>
          <Link to="/" className="admin-page__back-link">
            ← <FormattedMessage id="adminPage.backToHome" defaultMessage="Zpět na hlavní stránku" />
          </Link>
        </div>

        <form className="admin-form" onSubmit={handleSubmit}>
          {/* Basic Information */}
          <div className="form-section">
            <h2><FormattedMessage id="adminPage.basicInfo" defaultMessage="Základní informace" /></h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="title"><FormattedMessage id="adminForm.titleCs" defaultMessage="Název (CS)" /> *</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="titleEn"><FormattedMessage id="adminForm.titleEn" defaultMessage="Název (EN)" /> *</label>
                <input
                  type="text"
                  id="titleEn"
                  name="titleEn"
                  value={formData.titleEn}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="form-section">
            <h2><FormattedMessage id="adminPage.description" defaultMessage="Popis" /></h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="description"><FormattedMessage id="adminForm.descriptionCs" defaultMessage="Popis (CS)" /> *</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="descriptionEn"><FormattedMessage id="adminForm.descriptionEn" defaultMessage="Popis (EN)" /> *</label>
                <textarea
                  id="descriptionEn"
                  name="descriptionEn"
                  value={formData.descriptionEn}
                  onChange={handleInputChange}
                  rows="3"
                  required
                />
              </div>
            </div>
          </div>

          {/* Tags and Categories */}
          <div className="form-section">
            <h2><FormattedMessage id="adminPage.tagsAndCategories" defaultMessage="Štítky a kategorie" /></h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="tags"><FormattedMessage id="adminForm.tagsCs" defaultMessage="Štítky (CS) - oddělené čárkami" /> *</label>
                <input
                  type="text"
                  id="tags"
                  name="tags"
                  value={formData.tags}
                  onChange={handleInputChange}
                  placeholder={intl.formatMessage({id: 'adminForm.tagsCsPlaceholder', defaultMessage: 'např: React, JavaScript, frontend'})}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="tagsEn"><FormattedMessage id="adminForm.tagsEn" defaultMessage="Štítky (EN) - oddělené čárkami" /> *</label>
                <input
                  type="text"
                  id="tagsEn"
                  name="tagsEn"
                  value={formData.tagsEn}
                  onChange={handleInputChange}
                  placeholder={intl.formatMessage({id: 'adminForm.tagsEnPlaceholder', defaultMessage: 'e.g: React, JavaScript, frontend'})}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="category"><FormattedMessage id="adminForm.categoryCs" defaultMessage="Kategorie (CS)" /> *</label>
                <input
                  type="text"
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  placeholder={intl.formatMessage({id: 'adminForm.categoryCsPlaceholder', defaultMessage: 'např: tutorial, technologie'})}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="categoryEn"><FormattedMessage id="adminForm.categoryEn" defaultMessage="Kategorie (EN)" /> *</label>
                <input
                  type="text"
                  id="categoryEn"
                  name="categoryEn"
                  value={formData.categoryEn}
                  onChange={handleInputChange}
                  placeholder={intl.formatMessage({id: 'adminForm.categoryEnPlaceholder', defaultMessage: 'e.g: tutorial, technology'})}
                  required
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="form-section">
            <h2><FormattedMessage id="adminPage.content" defaultMessage="Obsah" /></h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="markdown"><FormattedMessage id="adminForm.markdownCs" defaultMessage="Markdown obsah (CS)" /> *</label>
                <textarea
                  id="markdown"
                  name="markdown"
                  value={formData.markdown}
                  onChange={handleInputChange}
                  rows="15"
                  placeholder={intl.formatMessage({id: 'adminForm.markdownCsPlaceholder', defaultMessage: '# Nadpis článku\n\nVáš obsah zde...'})}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="markdownEn"><FormattedMessage id="adminForm.markdownEn" defaultMessage="Markdown obsah (EN)" /> *</label>
                <textarea
                  id="markdownEn"
                  name="markdownEn"
                  value={formData.markdownEn}
                  onChange={handleInputChange}
                  rows="15"
                  placeholder={intl.formatMessage({id: 'adminForm.markdownEnPlaceholder', defaultMessage: '# Article Title\n\nYour content here...'})}
                  required
                />
              </div>
            </div>
          </div>

          {/* Metadata */}
          <div className="form-section">
            <h2><FormattedMessage id="adminPage.metadata" defaultMessage="Metadata" /></h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="author"><FormattedMessage id="adminForm.author" defaultMessage="Autor" /></label>
                <input
                  type="text"
                  id="author"
                  name="author"
                  value={formData.author}
                  onChange={handleInputChange}
                  placeholder={intl.formatMessage({id: 'adminForm.authorPlaceholder', defaultMessage: 'Mini Blog Team'})}
                />
              </div>

              <div className="form-group">
                <label htmlFor="readingTime"><FormattedMessage id="adminForm.readingTime" defaultMessage="Doba čtení" /></label>
                <input
                  type="text"
                  id="readingTime"
                  name="readingTime"
                  value={formData.readingTime}
                  onChange={handleInputChange}
                  placeholder={intl.formatMessage({id: 'adminForm.readingTimePlaceholder', defaultMessage: '5 min'})}
                />
              </div>
            </div>
          </div>

          <div className="admin-form__actions">
            <Link to="/" className="btn-secondary">
              <FormattedMessage id="adminForm.cancel" defaultMessage="Zrušit" />
            </Link>
            <button type="submit" className="btn-primary">
              <FormattedMessage id="adminForm.export" defaultMessage="Exportovat soubory" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminPage;