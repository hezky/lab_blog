# ArticlePage Component

## Description
Page for displaying article details. Simple wrapper component that encapsulates ArticleView component with appropriate service function.

## Functionality
- Provides layout for article detail display
- Passes correct fetch function to ArticleView
- Ensures responsive container for article
- Serves as route endpoint for `/post/:slug`

## Architecture
Component implements separation of concerns:
- **ArticlePage** - responsible for layout and routing
- **ArticleView** - responsible for content display
- **fetchArticleBySlug** - responsible for data loading

## Props
Component accepts no props - gets everything needed from URL params.

## Structure
- `article-page` - main page container
- `container` - responsive content wrapper

## Dependencies
- ArticleView component
- fetchArticleBySlug service function
- ArticlePage.css styles

## Usage
```jsx
import ArticlePage from './pages/ArticlePage/ArticlePage';

// In Router
<Route path="/post/:slug" element={<ArticlePage />} />
```

## Data Flow
1. URL contains slug parameter (`/post/my-article`)
2. ArticleView extracts slug from useParams hook
3. Calls fetchArticleBySlug(slug) to load data
4. Displays article or error state

## Notes
- Very simple component with single responsibility
- Separates routing from content display
- Allows easy testing and maintenance
- Container provides consistent width across pages