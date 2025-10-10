// admin-blog/frontend/src/components/EditForm/EditForm.jsx
// Form component for editing article content with internationalization
// Does NOT handle image uploads or rich text editing

import React, { useState, useEffect } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import './EditForm.css';

const EditForm = ({ article, onSave, onCancel, isLoading }) => {
  const intl = useIntl();
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    title_en: '',
    description: '',
    description_en: '',
    markdown: '',
    markdown_en: '',
    tags: [],
    tags_en: [],
    category: '',
    metadata: {}
  });

  const [tagsInput, setTagsInput] = useState('');
  const [tagsEnInput, setTagsEnInput] = useState('');

  // Load categories
  useEffect(() => {
    fetch('/data/categories.json')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error('Failed to load categories:', err));
  }, []);

  useEffect(() => {
    if (article) {
      setFormData({
        title: article.title || '',
        title_en: article['title.en'] || article.title_en || '',
        description: article.description || '',
        description_en: article['description.en'] || article.description_en || '',
        markdown: article.markdown || '',
        markdown_en: article['markdown.en'] || article.markdown_en || '',
        tags: article.tags || [],
        tags_en: article['tags.en'] || article.tags_en || [],
        category: article.category || '',
        metadata: article.metadata || {}
      });
      setTagsInput((article.tags || []).join(', '));
      setTagsEnInput((article['tags.en'] || article.tags_en || []).join(', '));
    } else {
      // New article
      setFormData({
        title: '',
        title_en: '',
        description: '',
        description_en: '',
        markdown: '',
        markdown_en: '',
        tags: [],
        tags_en: [],
        category: '',
        metadata: { readingTime: '5 min' }
      });
      setTagsInput('');
      setTagsEnInput('');
    }
  }, [article]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTagsChange = (value, isEnglish = false) => {
    if (isEnglish) {
      setTagsEnInput(value);
      const tags = value.split(',').map(tag => tag.trim()).filter(tag => tag);
      handleInputChange('tags_en', tags);
    } else {
      setTagsInput(value);
      const tags = value.split(',').map(tag => tag.trim()).filter(tag => tag);
      handleInputChange('tags', tags);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleMetadataChange = (key, value) => {
    setFormData(prev => ({
      ...prev,
      metadata: {
        ...prev.metadata,
        [key]: value
      }
    }));
  };

  return (
    <div className="edit-form">
      <div className="edit-form__header">
        <h2 className="edit-form__title">
          {article ? 'Editace článku' : 'Nový článek'}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="edit-form__form">
        {/* Czech version */}
        <div className="edit-form__section">
          <h3 className="edit-form__section-title">Česká verze</h3>

          <div className="edit-form__field">
            <label className="edit-form__label">Titulek *</label>
            <input
              type="text"
              className="edit-form__input"
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              required
            />
          </div>

          <div className="edit-form__field">
            <label className="edit-form__label"><FormattedMessage id="edit.descriptionCs" /> *</label>
            <textarea
              className="edit-form__textarea edit-form__textarea--small"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              rows="3"
              required
            />
          </div>

          <div className="edit-form__field">
            <label className="edit-form__label">Obsah (Markdown) *</label>
            <textarea
              className="edit-form__textarea edit-form__textarea--large"
              value={formData.markdown}
              onChange={(e) => handleInputChange('markdown', e.target.value)}
              rows="12"
              required
            />
          </div>

          <div className="edit-form__field">
            <label className="edit-form__label">Tagy (oddělené čárkou)</label>
            <input
              type="text"
              className="edit-form__input"
              value={tagsInput}
              onChange={(e) => handleTagsChange(e.target.value)}
              placeholder="React, JavaScript, Frontend"
            />
          </div>

          <div className="edit-form__field">
            <label className="edit-form__label"><FormattedMessage id="edit.categoryCs" /></label>
            <select
              className="edit-form__input"
              value={formData.category}
              onChange={(e) => handleInputChange('category', e.target.value)}
            >
              <option value="">-- Vyberte kategorii --</option>
              {categories.map(cat => (
                <option key={cat.code} value={cat.code}>
                  {cat.label[intl.locale] || cat.label.cs}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* English version */}
        <div className="edit-form__section">
          <h3 className="edit-form__section-title">Anglická verze (volitelné)</h3>

          <div className="edit-form__field">
            <label className="edit-form__label">Title</label>
            <input
              type="text"
              className="edit-form__input"
              value={formData.title_en}
              onChange={(e) => handleInputChange('title_en', e.target.value)}
            />
          </div>

          <div className="edit-form__field">
            <label className="edit-form__label">Description</label>
            <textarea
              className="edit-form__textarea edit-form__textarea--small"
              value={formData.description_en}
              onChange={(e) => handleInputChange('description_en', e.target.value)}
              rows="3"
            />
          </div>

          <div className="edit-form__field">
            <label className="edit-form__label">Content (Markdown)</label>
            <textarea
              className="edit-form__textarea edit-form__textarea--large"
              value={formData.markdown_en}
              onChange={(e) => handleInputChange('markdown_en', e.target.value)}
              rows="12"
            />
          </div>

          <div className="edit-form__field">
            <label className="edit-form__label">Tags (comma separated)</label>
            <input
              type="text"
              className="edit-form__input"
              value={tagsEnInput}
              onChange={(e) => handleTagsChange(e.target.value, true)}
              placeholder="React, JavaScript, Frontend"
            />
          </div>
        </div>

        {/* Metadata */}
        <div className="edit-form__section">
          <h3 className="edit-form__section-title">Metadata</h3>

          <div className="edit-form__field">
            <label className="edit-form__label">Doba čtení</label>
            <input
              type="text"
              className="edit-form__input"
              value={formData.metadata.readingTime || ''}
              onChange={(e) => handleMetadataChange('readingTime', e.target.value)}
              placeholder="5 min"
            />
          </div>

          <div className="edit-form__field">
            <label className="edit-form__label">Repozitář</label>
            <input
              type="text"
              className="edit-form__input"
              value={formData.metadata.repo || ''}
              onChange={(e) => handleMetadataChange('repo', e.target.value)}
              placeholder="https://github.com/user/repository"
            />
          </div>
        </div>

        {/* Action buttons */}
        <div className="edit-form__actions">
          <button
            type="button"
            className="edit-form__button edit-form__button--secondary"
            onClick={onCancel}
            disabled={isLoading}
          >
            <FormattedMessage id="edit.cancel" />
          </button>
          <button
            type="submit"
            className="edit-form__button edit-form__button--primary"
            disabled={isLoading}
          >
            {isLoading ? <FormattedMessage id="menu.loading" /> : <FormattedMessage id="edit.save" />}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditForm;