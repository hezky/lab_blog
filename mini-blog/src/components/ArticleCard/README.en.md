# ArticleCard Component

## Description
Article card component for displaying article preview with basic information. Each card is a link to the article detail.

## Functionality
- Displays article title, date, and description
- Formats date according to active language (CS/EN)
- Entire card functions as a link to article detail
- Uses semantic HTML tags (article, time)
- Implements BEM methodology for CSS classes
- Supports localization through React Intl

## Props
- `article` (Object) - article object with properties:
  - `id` (String) - unique article identifier
  - `title` (String) - article title
  - `date` (String) - publication date (ISO format)
  - `description` (String, optional) - short article description

## Component Functions
- `formatDate()` - formats date according to locale settings (cs-CZ / en-US)

## Structure
- `article-card` - main card container
- `article-card__link` - link wrapping entire card
- `article-card__content` - main card content
- `article-card__title` - article heading
- `article-card__date` - publication date
- `article-card__excerpt` - article description
- `article-card__footer` - footer with "Read more" link
- `article-card__read-more` - link text

## Dependencies
- React Router Dom (Link)
- React Intl (FormattedMessage, useIntl)
- ArticleCard.css styles

## Usage
```jsx
import ArticleCard from './components/ArticleCard/ArticleCard';

const article = {
  id: 'article-1',
  title: 'Article Title',
  date: '2025-01-01',
  description: 'Short article description...'
};

<ArticleCard article={article} />
```

## Notes
- Entire card is clickable
- Date automatically formats according to language
- Description is optional - if not provided, won't be displayed
- Uses proper datetime attribute for accessibility