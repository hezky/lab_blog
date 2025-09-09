# HomePage Component

## Description
Main page of the mini-blog with hero section, decorative animated SVG graphics, and article list. Automatically loads articles and reacts to language changes.

## Functionality
- Displays hero section with blog title and description
- Contains complex animated SVG graphics with geometric shapes
- Loads list of all articles via service function
- Reacts to language changes and reloads articles
- Shows loading, error and empty states
- Supports localization of all texts

## Component State
- `articles` - array of loaded articles
- `loading` - indicates ongoing loading
- `error` - error message on failed loading

## SVG Animation
Contains complex animated graphics with:
- Rotating hexagon with glow effect (60s cycle)
- Inner rotating triangle (45s cycle)
- Orbital circles with different speeds (15-25s)
- Pulsing background circles
- Animated connecting lines
- Wave animation
- Blinking decorative dots

## Event Listeners
- `languageChange` - reacts to language change and reloads articles

## Structure
- `home-page` - main page container
- `home-page__hero` - hero section with title
- `home-page__title` - main blog heading
- `home-page__subtitle` - subtitle/description
- `home-page__decoration` - SVG container
- `home-page__svg` - animated SVG graphics
- `home-page__articles` - article list section
- `home-page__section-title` - article section heading

## SVG Color Palette
- `#EF8354` - primary orange
- `#F7464E` - red accent
- `#4F5D75` - dark blue
- `#2D3142` - dark gray
- `#BFC0C0` - light gray

## Dependencies
- React Intl (FormattedMessage)
- ArticleList component
- fetchArticles service
- HomePage.css styles

## Usage
```jsx
import HomePage from './pages/HomePage/HomePage';

// In Router
<Route path="/" element={<HomePage />} />
```

## Localization Keys
- `app.title` - application name
- `app.subtitle` - application description
- `home.latestArticles` - article section heading

## Notes
- SVG is fully responsive with viewBox
- Animations are optimized for performance
- Component handles event listener cleanup
- Uses service layer for data loading