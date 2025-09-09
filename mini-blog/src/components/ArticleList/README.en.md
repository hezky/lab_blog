# ArticleList Component

## Description
Component for displaying a list of articles as cards. Handles various states - loading, error, and empty list.

## Functionality
- Displays list of articles using ArticleCard components
- Renders skeleton loading state during data fetching
- Shows error message on failed loading
- Displays empty state when no articles are available
- Uses BEM methodology for CSS classes

## Props
- `articles` (Array) - array of article objects to display
- `loading` (Boolean) - indicates whether data is being loaded
- `error` (String) - error message on failed loading

## Component States
1. **Loading state** - displays 6 skeleton cards
2. **Error state** - shows error message with problem description
3. **Empty state** - shows message about empty list
4. **Normal state** - displays list of ArticleCard components

## Structure
- `article-list` - main container
- `article-list--loading` - modifier for loading state
- `article-list--error` - modifier for error state
- `article-list--empty` - modifier for empty state
- `article-list__skeleton` - skeleton container
- `article-list__error-message` - error message container
- `article-list__empty-message` - empty message container

## Dependencies
- ArticleCard component
- ArticleList.css styles

## Usage
```jsx
import ArticleList from './components/ArticleList/ArticleList';

const articles = [
  { slug: 'article-1', title: 'Title', date: '2025-01-01', ... }
];

<ArticleList 
  articles={articles}
  loading={false}
  error={null}
/>
```

## Notes
- Component is fully responsive
- Skeleton has fixed height of 200px
- Error messages are in Czech