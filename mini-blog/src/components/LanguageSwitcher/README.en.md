# LanguageSwitcher Component

## Description
Component for switching languages between Czech and English. Displays flag of current language and saves selection to localStorage.

## Functionality
- Toggles between Czech (cs) and English (en)
- Shows corresponding flag (Czech/British)
- Saves language selection to localStorage
- Sets lang attribute on HTML element
- Dispatches custom 'languageChange' event
- Provides accessibility labels and tooltips

## Component State
- `currentLanguage` - currently selected language ('cs' or 'en')

## Data Persistence
- Language is saved to `localStorage.setItem('selectedLanguage')`
- On load, restores saved language or defaults to 'en'
- Cross-tab synchronization via custom event

## SVG Flags
- **Czech Flag** - red-white with blue triangle
- **British Flag** - Union Jack with precise proportions and colors

## Structure
- `language-switcher` - main button container
- `language-switcher__flag-container` - flag container
- `language-switcher__flag-container--active` - active state modifier
- `language-switcher__flag` - SVG flag
- `language-switcher__code` - language code (CS/EN)

## Events
- `click` - toggles language
- `languageChange` - custom event dispatched on change

## Dependencies
- LanguageSwitcher.css styles

## Usage
```jsx
import LanguageSwitcher from './components/LanguageSwitcher/LanguageSwitcher';

<LanguageSwitcher />
```

## Accessibility
- `aria-label` with action information
- `title` tooltip with action description in appropriate language
- Semantic button element

## Notes
- Default language is English
- Flags are created using SVG for perfect scalability
- languageChange event allows other components to react to changes