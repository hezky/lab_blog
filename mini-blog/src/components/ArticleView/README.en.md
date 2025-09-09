# ArticleView Component

## Description
Component for displaying full article content. Loads article by slug parameter, processes Markdown to HTML and displays it with syntax highlighting.

## Functionality
- Loads article by URL parameter (slug)
- Processes Markdown content to HTML using remark
- Sanitizes HTML content for security (DOMPurify)
- Highlights code using Prism.js
- Formats date according to active language
- Shows loading, error and empty states
- Provides navigation back to article list

## Props
- `fetchArticle` (Function) - function for loading article by slug

## Component State
- `article` - loaded article with HTML content
- `loading` - indicates ongoing loading
- `error` - error message on failed loading

## Markdown Processing
1. Loads article via fetchArticle function
2. Processes Markdown to HTML (remark + remark-html)
3. Sanitizes HTML (DOMPurify)
4. Saves as htmlContent to state
5. After rendering applies Prism.js highlighting

## Supported languages for syntax highlighting
- JavaScript, TypeScript
- JSX, TSX  
- CSS, JSON
- Bash, Python

## Structure
- `article-view` - main article container
- `article-view--loading` - modifier for loading state
- `article-view--error` - modifier for error state
- `article-view__header` - article header
- `article-view__title` - article title
- `article-view__date` - publication date
- `article-view__content` - article body (HTML)
- `article-view__back-link` - link back to list

## Dependencies
- React Router Dom (useParams, Link)
- React Intl (FormattedMessage, useIntl)
- remark, remark-html - Markdown processing
- DOMPurify - HTML sanitization
- Prism.js - syntax highlighting
- ArticleView.css, prism-themes.css

## Usage
```jsx
import ArticleView from './components/ArticleView/ArticleView';

const fetchArticle = async (slug) => {
  // article loading implementation
};

<ArticleView fetchArticle={fetchArticle} />
```

## Notes
- Component automatically loads article based on URL
- HTML is sanitized against XSS attacks
- Code highlighting has short delay for proper DOM loading
- Supports localization of error messages