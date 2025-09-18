# Header Component

## Description
Main page header component for the mini-blog. Contains the blog title as a link to the homepage and main navigation with language switcher.

## Functionality
- Displays application title as a clickable link to homepage
- Provides main navigation with link to articles
- Integrates language switcher for multilingual support
- Uses React Intl for text localization
- Implements BEM methodology for CSS classes

## Props
Component accepts no props - all texts are localized through React Intl.

## Structure
- `header` - main container with BEM class
- `header__inner` - inner wrapper for flexbox layout
- `header__logo` - logo/title area
- `header__title` - heading with application name
- `header__nav` - navigation area
- `header__nav-link` - individual navigation links

## Dependencies
- React Router Dom (Link)
- React Intl (FormattedMessage)
- LanguageSwitcher component
- Header.css styles

## Usage
```jsx
import Header from './components/Header/Header';

// In App component
<Header />
```

## Notes
- Component is fully responsive
- Follows accessibility standards (aria-label)
- Uses semantic HTML tags