// src/services/github.js
// Service for fetching articles from GitHub repository
// Does NOT handle authentication or private repositories

import axios from 'axios';
import { config } from '../config';

// GitHub repository configuration from config file
const { GITHUB_USER, GITHUB_REPO, ARTICLES_PATH, EXCERPT_COUNT, EXCERPT_LENGTH } = config;

const githubApi = axios.create({
  baseURL: 'https://api.github.com',
  headers: {
    'Accept': 'application/vnd.github.v3+json'
  }
});

/**
 * Parse article metadata from filename
 * Expected format: YYYY-MM-DD-slug.md
 */
const parseArticleFromFile = (file) => {
  const filename = file.name.replace('.md', '');
  const parts = filename.match(/^(\d{4}-\d{2}-\d{2})-(.+)$/);
  
  if (!parts) {
    return null;
  }
  
  const [, date, slug] = parts;
  
  // Extract title from slug (replace hyphens with spaces and capitalize)
  const title = slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
  
  return {
    slug,
    date,
    title,
    filename: file.name,
    path: file.path,
    sha: file.sha
  };
};

/**
 * Fetch list of articles from GitHub repository
 */
export const fetchArticles = async () => {
  try {
    const response = await githubApi.get(
      `/repos/${GITHUB_USER}/${GITHUB_REPO}/contents/${ARTICLES_PATH}`
    );
    
    // Filter only markdown files and parse metadata
    const articles = response.data
      .filter(file => file.type === 'file' && file.name.endsWith('.md'))
      .map(parseArticleFromFile)
      .filter(article => article !== null)
      .sort((a, b) => new Date(b.date) - new Date(a.date)); // Sort by date, newest first
    
    // Fetch excerpts for each article (first paragraph)
    const articlesWithExcerpts = await Promise.all(
      articles.slice(0, EXCERPT_COUNT).map(async (article) => {
        try {
          const content = await fetchArticleContent(article.slug);
          // Extract first paragraph as excerpt
          const lines = content.split('\n').filter(line => line.trim());
          const firstParagraph = lines.find(line => !line.startsWith('#'));
          return {
            ...article,
            excerpt: firstParagraph ? firstParagraph.substring(0, EXCERPT_LENGTH) + '...' : ''
          };
        } catch {
          return article;
        }
      })
    );
    
    return articlesWithExcerpts;
  } catch (error) {
    console.error('Error fetching articles:', error);
    throw new Error('Nepodařilo se načíst seznam článků');
  }
};

/**
 * Fetch single article content from GitHub
 */
export const fetchArticleContent = async (slug) => {
  try {
    // First, get the list of files to find the correct filename
    const filesResponse = await githubApi.get(
      `/repos/${GITHUB_USER}/${GITHUB_REPO}/contents/${ARTICLES_PATH}`
    );
    
    // Find the file that matches the slug
    const file = filesResponse.data.find(f => {
      if (!f.name.endsWith('.md')) return false;
      const parsed = parseArticleFromFile(f);
      return parsed && parsed.slug === slug;
    });
    
    if (!file) {
      throw new Error('Článek nenalezen');
    }
    
    // Fetch the file content
    const contentResponse = await githubApi.get(file.download_url);
    
    return contentResponse.data;
  } catch (error) {
    console.error('Error fetching article content:', error);
    throw new Error('Nepodařilo se načíst obsah článku');
  }
};

/**
 * Fetch article with full content
 */
export const fetchArticle = async (slug) => {
  try {
    // Get list of articles to find metadata
    const articles = await fetchArticles();
    const articleMeta = articles.find(a => a.slug === slug);
    
    if (!articleMeta) {
      throw new Error('Článek nenalezen');
    }
    
    // Get full content
    const content = await fetchArticleContent(slug);
    
    // Extract title from content if it starts with # 
    const lines = content.split('\n');
    let title = articleMeta.title;
    let cleanContent = content;
    
    if (lines[0].startsWith('# ')) {
      title = lines[0].replace('# ', '').trim();
      cleanContent = lines.slice(1).join('\n').trim();
    }
    
    return {
      ...articleMeta,
      title,
      content: cleanContent
    };
  } catch (error) {
    console.error('Error fetching article:', error);
    throw error;
  }
};