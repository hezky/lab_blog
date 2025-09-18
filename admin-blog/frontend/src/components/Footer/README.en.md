# Footer Component

## Description
Page footer component with copyright information and basic blog details. Contains hidden access to admin interface.

## Functionality
- Displays application name and description
- Automatically updates year in copyright
- Supports text localization through React Intl
- Contains hidden trigger for admin page access
- Uses BEM methodology for CSS classes

## Component State
- `secretClicks` - click counter for hidden admin access trigger

## Hidden Functionality
- Small dot after copyright text is clickable
- Single click activates redirect to `/admin` page
- Counter resets after activation
- Trigger is hidden (aria-hidden) from screen readers

## Props
Component accepts no props - all texts are localized.

## Structure
- `footer` - main footer container
- `footer__content` - footer content wrapper
- `footer__info` - blog information section
- `footer__title` - application name
- `footer__description` - application description
- `footer__copyright` - copyright section
- `footer__copyright-text` - copyright text
- `footer__secret-trigger` - hidden admin trigger

## Dependencies
- React Intl (FormattedMessage)
- React Router Dom (useNavigate)
- Footer.css styles

## Usage
```jsx
import Footer from './components/Footer/Footer';

// In App component
<Footer />
```

## Localization Keys
- `app.title` - application name
- `footer.description` - blog description
- `footer.copyright` - copyright text with year

## Notes
- Automatically inserts current year
- Secret trigger is nearly invisible (4px wide, 1px tall)
- Admin access is activated with single click
- Component is fully responsive