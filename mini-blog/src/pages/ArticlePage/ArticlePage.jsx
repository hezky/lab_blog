// src/pages/ArticlePage/ArticlePage.jsx
// Article detail page component
// Does NOT handle article editing or comments

import React from 'react';
import ArticleView from '../../components/ArticleView/ArticleView';
import { fetchArticleBySlug } from '../../services/articles';
import './ArticlePage.css';

const ArticlePage = () => {
  return (
    <div className="article-page">
      <div className="container">
        <ArticleView fetchArticle={fetchArticleBySlug} />
      </div>
    </div>
  );
};

export default ArticlePage;