# AdminPage Component

## Description
Secret admin page for creating new articles. Accessible only through hidden trigger in footer. Provides form for creating multilingual articles and exports JSON files.

## Functionality
- Form for creating multilingual articles (CS/EN)
- Automatic article ID generation with timestamp
- Export of two JSON files: articles.json and {articleId}.json
- Required field validation
- All text localization through React Intl
- Form reset after successful export

## Component State
- `formData` - form data object containing all fields

## Form Fields
### Basic Information
- `title` / `titleEn` - article title in Czech/English
- `description` / `descriptionEn` - article description

### Categorization
- `tags` / `tagsEn` - tags separated by commas
- `category` / `categoryEn` - article category

### Content
- `markdown` / `markdownEn` - Markdown article content

### Metadata
- `author` - author (default: "Mini Blog Team")
- `readingTime` - reading time (default: "5 min")

## Key Functions
- `generateArticleId()` - generates unique article ID
- `formatTags()` - processes tags from string to array
- `getCurrentDate()` - returns today's date in ISO format
- `createArticleListItem()` - creates record for articles.json
- `createArticleFile()` - creates complete article file
- `downloadFile()` - downloads JSON file to computer

## Export Process
1. Generates unique article ID
2. Loads current articles.json from server
3. Adds new article to beginning of list
4. Downloads updated articles.json
5. Downloads file with article content
6. Resets form

## Structure
- `admin-page` - main page container
- `admin-page__header` - header with title and navigation
- `admin-page__title` - main heading
- `admin-page__back-link` - link back to homepage
- `admin-form` - main form
- `form-section` - form section
- `form-row` - row with fields
- `form-group` - field group with label
- `admin-form__actions` - action buttons

## Dependencies
- React Intl (FormattedMessage, useIntl)
- React Router Dom (Link)
- AdminPage.css styles

## Usage
```jsx
import AdminPage from './pages/AdminPage/AdminPage';

// In Router (hidden route)
<Route path="/admin" element={<AdminPage />} />
```

## Security
- Page is hidden, accessible only through trigger
- Contains no sensitive server operations
- Only generates and downloads JSON files locally

## Notes
- All required fields are marked with asterisk (*)
- Form supports full localization
- Article IDs contain timestamp for uniqueness
- Files download directly to Downloads folder