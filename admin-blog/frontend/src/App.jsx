// admin-blog/frontend/src/App.jsx
// Main application component with 3-column layout
// Does NOT handle routing or authentication

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Menu from './components/Menu/Menu';
import EditForm from './components/EditForm/EditForm';
import Preview from './components/Preview/Preview';
import StyleSwitcher from './components/StyleSwitcher/StyleSwitcher';
import './App.css';

const API_BASE = '/api';

const App = () => {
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

  const loadArticles = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await axios.get(`${API_BASE}/articles/`);
      setArticles(response.data);
    } catch (err) {
      setError('Nepodařilo se načíst články. Zkuste synchronizovat data.');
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
      alert('Data byla úspěšně synchronizována!');
    } catch (err) {
      setError('Synchronizace se nezdařila. Zkontrolujte, zda běží backend server.');
      console.error('Sync failed:', err);
      alert('Synchronizace se nezdařila. Zkontrolujte, zda běží backend server.');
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
      setError('Nepodařilo se načíst článek.');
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
      setIsEditing(false);
      setFormData(savedArticle);
      setCurrentColumn('preview');

      alert('Článek byl úspěšně uložen!');
    } catch (err) {
      setError('Nepodařilo se uložit článek.');
      console.error('Failed to save article:', err);
      alert('Nepodařilo se uložit článek. Zkontrolujte zadané údaje.');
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
    if (!confirm('Opravdu chcete smazat tento článek? Tato akce je nevratná.')) {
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

      alert('Článek byl úspěšně smazán!');
    } catch (err) {
      setError('Nepodařilo se smazat článek.');
      console.error('Failed to delete article:', err);
      alert('Nepodařilo se smazat článek.');
    } finally {
      setIsLoading(false);
    }
  };

  const showColumn = (column) => {
    setCurrentColumn(column);
  };

  return (
    <div className="app">
      <StyleSwitcher />
      <Header />

      {error && (
        <div className="app__error">
          <div className="container">
            <p>{error}</p>
            <button onClick={() => setError(null)}>Zavřít</button>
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
              Menu
            </button>
            <button
              className={`app__column-button ${currentColumn === 'edit' ? 'app__column-button--active' : ''}`}
              onClick={() => showColumn('edit')}
              disabled={!isEditing}
            >
              Editace
            </button>
            <button
              className={`app__column-button ${currentColumn === 'preview' ? 'app__column-button--active' : ''}`}
              onClick={() => showColumn('preview')}
              disabled={!selectedArticle && !formData}
            >
              Náhled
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
                  <h2>Editační formulář</h2>
                  <p>Vyberte článek ze seznamu nebo vytvořte nový pro editaci.</p>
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
  );
};

export default App;