// src/services/articles.js
// Service for fetching articles from local data directory
// Does NOT use GitHub API - loads from public/data folder

import axios from 'axios';

/**
 * Get current language from localStorage
 */
const getCurrentLanguage = () => {
  return localStorage.getItem('selectedLanguage') || 'en';
};

/**
 * Process articles to use correct language fields
 */
const processArticlesForLanguage = (articles, language) => {
  return articles.map(article => {
    const isEnglish = language === 'en';
    
    return {
      ...article,
      title: isEnglish && article['title.en'] ? article['title.en'] : article.title,
      description: isEnglish && article['description.en'] ? article['description.en'] : article.description,
      tags: isEnglish && article['tags.en'] ? article['tags.en'] : article.tags,
      category: isEnglish && article['category.en'] ? article['category.en'] : article.category,
    };
  });
};

/**
 * Fetch list of articles from local JSON file
 */
export const fetchArticles = async () => {
  try {
    const response = await axios.get('/data/articles.json');
    const language = getCurrentLanguage();
    return processArticlesForLanguage(response.data, language);
  } catch (error) {
    console.error('Error fetching articles:', error);
    const language = getCurrentLanguage();
    throw new Error(language === 'cs' ? 'Nepodařilo se načíst seznam článků' : 'Failed to load articles list');
  }
};

/**
 * Fetch single article content
 */
export const fetchArticle = async (articleId) => {
  try {
    // First get the list to find the article metadata
    const response = await axios.get('/data/articles.json');
    const language = getCurrentLanguage();
    const articles = processArticlesForLanguage(response.data, language);
    const articleMeta = articles.find(a => a.id === articleId);
    
    if (!articleMeta) {
      throw new Error(language === 'cs' ? 'Článek nenalezen' : 'Article not found');
    }
    
    // Then fetch the full article content
    const articleResponse = await axios.get(`/data/${articleMeta.filename}`);
    const articleData = articleResponse.data;
    
    // Process article content for language
    const isEnglish = language === 'en';
    return {
      ...articleData,
      title: articleMeta.title,
      description: articleMeta.description,
      markdown: isEnglish && articleData['markdown.en'] ? articleData['markdown.en'] : articleData.markdown,
    };
  } catch (error) {
    console.error('Error fetching article:', error);
    const language = getCurrentLanguage();
    throw new Error(language === 'cs' ? 'Nepodařilo se načíst článek' : 'Failed to load article');
  }
};

/**
 * Get article by slug (for URL routing)
 */
export const fetchArticleBySlug = async (slug) => {
  try {
    // Convert slug to article ID (e.g., "article-001" from URL)
    const articleId = slug;
    return await fetchArticle(articleId);
  } catch (error) {
    console.error('Error fetching article by slug:', error);
    throw error;
  }
};