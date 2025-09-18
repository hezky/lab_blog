# LanguageSwitcher Component

## Purpose
Interactive language switcher with flag icons for the blog administration interface. Allows users to switch between Czech and English localization.

## Features
- Displays current language using flag and language code
- Toggle between Czech (CS) and English (EN)
- Saves selected language to localStorage
- Responsive design with mobile adjustments
- Hover effects and animations for better UX

## Integration
Imported and used in Header component as part of navigation. The component is independent and doesn't affect forms or other application parts.

## Technical Details
- Uses localStorage for language selection persistence
- Dispatches custom 'languageChange' event on language change
- SVG flags for precise display
- CSS adapted for dark theme admin interface