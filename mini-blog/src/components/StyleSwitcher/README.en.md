# StyleSwitcher Component

## Description
Component for switching between three color themes of the application. Displays colored dots representing individual themes and saves selection to localStorage.

## Functionality
- Provides 3 preset themes: Modern, Dark, Neon
- Each theme has its characteristic color
- Applies CSS classes to body element for theme change
- Saves theme selection to localStorage
- Provides visual feedback for active theme

## Themes
1. **Modern** (#FF6B35) - orange/modern theme
2. **Dark** (#4a4a4a) - dark theme
3. **Neon** (#00D9FF) - neon/cyan theme

## Component State
- `activeTheme` - currently selected theme ('modern', 'dark', 'gradient')

## Operation
- On theme change, removes all previous theme classes
- Adds new class `theme-{name}` to body element
- Saves selection to localStorage for future visits

## Structure
- `style-switcher` - main container
- `style-switcher__container` - wrapper for buttons
- `style-switcher__dot` - individual colored dots/buttons
- `style-switcher__dot--active` - active theme modifier

## CSS Classes for Themes
- `theme-modern` - modern theme
- `theme-dark` - dark theme
- `theme-gradient` - neon theme

## Dependencies
- StyleSwitcher.css styles

## Usage
```jsx
import StyleSwitcher from './components/StyleSwitcher/StyleSwitcher';

<StyleSwitcher />
```

## Accessibility
- `aria-label` with action description for each button
- `title` tooltip with theme name
- Semantic button elements

## Notes
- Default theme is 'modern'
- Themes are stored in localStorage under 'selectedTheme' key
- Colored dots have colors matching their theme
- Theme change is immediate without page refresh