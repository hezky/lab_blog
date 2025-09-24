// admin-blog/frontend/src/App.jsx
// Main application component with 3-column layout and internationalization
// Does NOT handle routing or authentication

import React, { useState, useEffect } from 'react';
import { IntlProvider, FormattedMessage } from 'react-intl';
import axios from 'axios';
import messagesEn from './locales/en.json';
import messagesCs from './locales/cs.json';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Menu from './components/Menu/Menu';
import EditForm from './components/EditForm/EditForm';
import Preview from './components/Preview/Preview';
import StyleSwitcher from './components/StyleSwitcher/StyleSwitcher';
import './App.css';

const API_BASE = '/api';

const messages = {
  en: messagesEn,
  cs: messagesCs
};

const App = () => {
  const [locale, setLocale] = useState(() => {
    return localStorage.getItem('selectedLanguage') || 'en';
  });
  const [articles, setArticles] = useState([]);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(null);
  const [currentColumn, setCurrentColumn] = useState('menu');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load articles on component mount
  useEffect(() => {
    loadArticles();
  }, []);

  // Listen for language changes
  useEffect(() => {
    const handleStorageChange = () => {
      const newLocale = localStorage.getItem('selectedLanguage') || 'en';
      setLocale(newLocale);
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('languageChange', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('languageChange', handleStorageChange);
    };
  }, []);

  const loadArticles = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await axios.get(`${API_BASE}/articles/`);
      setArticles(response.data);
    } catch (err) {
      setError('error.loadFailed');
      console.error('Failed to load articles:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const syncData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      await axios.get(`${API_BASE}/articles/sync`);
      await loadArticles();
      alert(messages[locale]['success.syncComplete']);
    } catch (err) {
      setError('error.syncFailed');
      console.error('Sync failed:', err);
      alert(messages[locale]['error.syncFailed']);
    } finally {
      setIsLoading(false);
    }
  };

  const handleArticleSelect = async (article) => {
    try {
      setError(null);
      // Load full article data
      const response = await axios.get(`${API_BASE}/articles/${article.id}`);
      setSelectedArticle(response.data);
      setIsEditing(true);
      setFormData(response.data);
      setCurrentColumn('edit');
    } catch (err) {
      setError('error.articleLoadFailed');
      console.error('Failed to load article:', err);
    }
  };

  const handleNewArticle = () => {
    setSelectedArticle(null);
    setIsEditing(true);
    setFormData(null);
    setCurrentColumn('edit');
  };

  const handleSave = async (articleData) => {
    try {
      setIsLoading(true);
      setError(null);

      console.log('handleSave - articleData being sent:', articleData);

      let savedArticle;
      if (selectedArticle) {
        // Update existing article
        const response = await axios.put(`${API_BASE}/articles/${selectedArticle.id}`, articleData);
        savedArticle = response.data;
      } else {
        // Create new article
        const response = await axios.post(`${API_BASE}/articles/`, articleData);
        savedArticle = response.data;
      }

      // Refresh articles list
      await loadArticles();

      // Update selected article and show preview
      setSelectedArticle(savedArticle);
      setFormData(savedArticle);
      setCurrentColumn('preview');

      alert(messages[locale]['success.articleSaved']);
    } catch (err) {
      setError('error.saveFailed');
      console.error('Failed to save article:', err);
      alert(messages[locale]['error.saveFailed']);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    if (selectedArticle) {
      setIsEditing(false);
      setFormData(selectedArticle);
      setCurrentColumn('preview');
    } else {
      setSelectedArticle(null);
      setIsEditing(false);
      setFormData(null);
      setCurrentColumn('menu');
    }
  };

  const handleDelete = async (articleId) => {
    if (!confirm(messages[locale]['confirm.deleteArticle'])) {
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      await axios.delete(`${API_BASE}/articles/${articleId}`);

      // Refresh articles list
      await loadArticles();

      // Reset state
      setSelectedArticle(null);
      setIsEditing(false);
      setFormData(null);
      setCurrentColumn('menu');

      alert(messages[locale]['success.articleDeleted']);
    } catch (err) {
      setError('error.deleteFailed');
      console.error('Failed to delete article:', err);
      alert(messages[locale]['error.deleteFailed']);
    } finally {
      setIsLoading(false);
    }
  };

  const showColumn = (column) => {
    setCurrentColumn(column);
  };

  return (
    <IntlProvider locale={locale} messages={messages[locale]}>
      <div className="app">
        <StyleSwitcher />
        <Header />

      {error && (
        <div className="app__error">
          <div className="container">
            <p><FormattedMessage id={error} /></p>
            <button onClick={() => setError(null)}>
              <FormattedMessage id="error.close" />
            </button>
          </div>
        </div>
      )}

      <main className="app__main">
        <div className="app__container">
          {/* Column switcher for mobile */}
          <div className="app__column-switcher">
            <button
              className={`app__column-button ${currentColumn === 'menu' ? 'app__column-button--active' : ''}`}
              onClick={() => showColumn('menu')}
            >
              <FormattedMessage id="menu.articles" />
            </button>
            <button
              className={`app__column-button ${currentColumn === 'edit' ? 'app__column-button--active' : ''}`}
              onClick={() => showColumn('edit')}
              disabled={!isEditing}
            >
              {selectedArticle ? <FormattedMessage id="edit.title" /> : <FormattedMessage id="edit.newTitle" />}
            </button>
            <button
              className={`app__column-button ${currentColumn === 'preview' ? 'app__column-button--active' : ''}`}
              onClick={() => showColumn('preview')}
              disabled={!selectedArticle && !formData}
            >
              <FormattedMessage id="preview.title" />
            </button>
          </div>

          {/* 3-column layout */}
          <div className="app__columns">
            {/* Column 1: Menu */}
            <div className={`app__column app__column--menu ${currentColumn === 'menu' ? 'app__column--active' : ''}`}>
              <Menu
                articles={articles}
                selectedArticleId={selectedArticle?.id}
                onArticleSelect={handleArticleSelect}
                onNewArticle={handleNewArticle}
                onSyncData={syncData}
                isLoading={isLoading}
              />
            </div>

            {/* Column 2: Edit Form */}
            <div className={`app__column app__column--edit ${currentColumn === 'edit' ? 'app__column--active' : ''}`}>
              {isEditing ? (
                <EditForm
                  article={selectedArticle}
                  onSave={handleSave}
                  onCancel={handleCancel}
                  isLoading={isLoading}
                />
              ) : (
                <div className="app__column-placeholder">
                  <h2><FormattedMessage id="placeholder.editFormTitle" /></h2>
                  <p><FormattedMessage id="placeholder.editForm" /></p>
                </div>
              )}
            </div>

            {/* Column 3: Preview */}
            <div className={`app__column app__column--preview ${currentColumn === 'preview' ? 'app__column--active' : ''}`}>
              <Preview
                article={selectedArticle}
                formData={isEditing ? formData : null}
                onDelete={handleDelete}
              />
            </div>
          </div>
        </div>
      </main>

      <Footer />
      </div>
    </IntlProvider>
  );
};

export default App;