# Technical Guide - Lab Blog

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [Application Components](#application-components)
5. [Data Model](#data-model)
6. [State Management](#state-management)
7. [Build and Deployment](#build-and-deployment)
8. [Development Environment](#development-environment)
9. [API and Data Flows](#api-and-data-flows)
10. [Security](#security)
11. [Performance and Optimization](#performance-and-optimization)
12. [Extensibility](#extensibility)
13. [Known Issues and Limitations](#known-issues-and-limitations)
14. [Migration and Updates](#migration-and-updates)

## Architecture Overview

Lab Blog is a Single Page Application (SPA) built on a modern React stack. The application runs entirely on the client without the need for a backend server.

### Architectural Principles

- **Client-side rendering**: All logic runs in the browser
- **Component-based**: Modular React components
- **State-driven**: Centralized state management
- **Responsive-first**: Adaptive design for all devices
- **Progressive enhancement**: Basic functionality works everywhere

### Key Architectural Decisions

1. **No routing**: Application doesn't use React Router - everything is on one page
2. **LocalStorage persistence**: Data is stored locally in the browser
3. **JSON data format**: Articles and metadata in JSON
4. **CSS-in-JS via LESS**: Styling using LESS preprocessor
5. **Vite build tool**: Fast development and optimized production builds

## Technology Stack

### Core Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-markdown": "^9.0.1",
  "remark-gfm": "^4.0.0",
  "react-icons": "^4.11.0"
}
```

### Development Dependencies

```json
{
  "@vitejs/plugin-react": "^4.0.3",
  "less": "^4.2.0",
  "vite": "^4.4.5"
}
```

### Technologies in Detail

- **React 18.2**: Utilizes Concurrent Features and automatic batching
- **Vite 4.4**: Lightning-fast HMR and optimized builds
- **LESS 4.2**: Advanced CSS features with variables and mixins
- **React Markdown 9**: Secure Markdown content rendering
- **React Icons 4.11**: Optimized SVG icons

## Project Structure

```
lab_blog/
├── public/
│   └── data/
│       ├── articles.json         # Article list
│       └── articles/            # Article JSON files
│           ├── article-001.json
│           ├── article-002.json
│           └── ...
├── src/
│   ├── App.jsx                  # Main application component
│   ├── main.jsx                 # React entry point
│   ├── components/              # React components
│   │   ├── ArticleList.jsx      # Article list
│   │   ├── ArticleView.jsx      # Article display
│   │   ├── MarkdownEditor.jsx   # Editor with preview
│   │   ├── MenuView.jsx         # Central menu
│   │   ├── Thoughts.jsx         # Thoughts management
│   │   └── ThoughtMetadata.jsx  # Metadata editor
│   ├── styles/                  # LESS styles
│   │   ├── layout.less          # Global layout
│   │   └── [component].less     # Component styles
│   └── utils/                   # Helper functions
│       └── imageUtils.js        # Image handling
├── scripts/
│   └── generate-article-list.js # List generator
├── vite.config.js               # Vite configuration
├── package.json                 # NPM dependencies
└── projectplan.md              # Project documentation
```

## Application Components

### App.jsx - Main Component

```javascript
// State management
const [columns, setColumns] = useState({
  list: true,
  menu: true,
  editor: false,
  view: true,
  thoughts: false
});
const [eyeMode, setEyeMode] = useState(false);
const [selectedArticle, setSelectedArticle] = useState(null);
```

**Responsibilities:**
- Global application state management
- Component coordination
- Responsive layout management
- LocalStorage persistence

### ArticleList.jsx - Article List

**Features:**
- Loading articles from JSON
- Fallback to GitHub API
- Real-time search
- Pagination (20 articles/page)
- Visual indicators for new articles

**State:**
```javascript
const [articles, setArticles] = useState([]);
const [filteredArticles, setFilteredArticles] = useState([]);
const [searchQuery, setSearchQuery] = useState('');
const [currentPage, setCurrentPage] = useState(1);
const [isLoading, setIsLoading] = useState(true);
```

### MarkdownEditor.jsx - Article Editor

**Features:**
- Live Markdown preview
- Import/Export JSON
- Drag & drop images
- Word/character counter
- Auto-save to localStorage

**Integration:**
```javascript
// Image handling
const handleImageUpload = async (file) => {
  const base64 = await convertToBase64(file);
  insertImageToMarkdown(base64, file.name);
};
```

### MenuView.jsx - Control Center

**Features:**
- Toggle Eye mode
- Column visibility management
- Adaptive UI based on Eye mode
- Mobile responsiveness

### ArticleView.jsx - Article Display

**Features:**
- Markdown rendering with GFM
- Responsive images
- Code highlighting
- HTML sanitization

**Markdown Configuration:**
```javascript
<ReactMarkdown 
  remarkPlugins={[remarkGfm]}
  components={{
    img: ImageComponent,
    code: CodeComponent
  }}
>
  {article.markdown}
</ReactMarkdown>
```

### Thoughts.jsx & ThoughtMetadata.jsx

**Features:**
- CRUD operations for thoughts
- Priority management
- Tag system
- Metadata editing
- LocalStorage persistence

## Data Model

### Article Schema

```typescript
interface Article {
  id: string;              // Unique identifier
  title: string;           // Article title
  date: string;            // ISO date (YYYY-MM-DD)
  description: string;     // Short description
  tags: string[];          // Tag array
  category: string;        // Article category
  markdown: string;        // Markdown content
  metadata?: {
    author?: string;       // Article author
    readingTime?: string;  // Estimated reading time
    [key: string]: any;    // Additional metadata
  }
}
```

### Thought Schema

```typescript
interface Thought {
  id: string;              // UUID
  text: string;            // Thought content
  priority: 'high' | 'medium' | 'low';
  timestamp: number;       // Unix timestamp
  articleId: string;       // Article reference
  tags?: string[];         // Thought tags
  author?: string;         // Thought author
  notes?: string;          // Additional notes
}
```

### LocalStorage Structure

```javascript
// Articles
localStorage.setItem('lab-blog-drafts', JSON.stringify(drafts));

// Thoughts
localStorage.setItem('lab-blog-thoughts', JSON.stringify(thoughts));

// Settings
localStorage.setItem('lab-blog-settings', JSON.stringify({
  eyeMode: boolean,
  columns: ColumnsState,
  lastSelectedArticle: string
}));
```

## State Management

### Global State in App.jsx

```javascript
// Main state objects
const [columns, setColumns] = useState(defaultColumns);
const [eyeMode, setEyeMode] = useState(false);
const [selectedArticle, setSelectedArticle] = useState(null);
const [isCreatingNew, setIsCreatingNew] = useState(false);
const [thoughts, setThoughts] = useState([]);
const [isMobile, setIsMobile] = useState(false);
```

### State Flow

1. **Uni-directional data flow**: Props down, events up
2. **LocalStorage sync**: Automatic saving of critical data
3. **Optimistic updates**: UI updates immediately
4. **Error boundaries**: Graceful error handling

### Context vs Props

Application uses prop drilling instead of Context API for:
- Better performance (fewer re-renders)
- Explicit data flow
- Simpler debugging

## Build and Deployment

### Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# Server runs on http://localhost:5173
```

### Production Build

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

### GitHub Pages Deployment

```bash
# Automatic deployment
npm run deploy
```

**Deployment Process:**
1. Build application with base path `/lab_blog/`
2. Copy `dist/index.html` to `dist/404.html`
3. Push to `gh-pages` branch
4. GitHub Pages automatically hosts

### Vite Config

```javascript
export default defineConfig({
  plugins: [react()],
  base: '/lab_blog/',
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true
      }
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser'
  }
});
```

## Development Environment

### Recommended Tools

- **VS Code** with extensions:
  - ES7+ React/Redux/React-Native snippets
  - Prettier - Code formatter
  - ESLint
  - LESS IntelliSense

### Development Workflow

1. **Feature branches**: Development on separate branches
2. **Hot Module Replacement**: Instant changes without refresh
3. **LESS watching**: Automatic style compilation
4. **React DevTools**: Component debugging

### Debugging

```javascript
// Development only logs
if (import.meta.env.DEV) {
  console.log('Debug info:', data);
}

// React DevTools profiling
<Profiler id="ArticleList" onRender={callback}>
  <ArticleList />
</Profiler>
```

## API and Data Flows

### Loading Articles

```javascript
// Primary source - local JSON
const loadArticlesFromLocal = async () => {
  const response = await fetch('/lab_blog/data/articles.json');
  return await response.json();
};

// Fallback - GitHub API
const loadArticlesFromGitHub = async () => {
  const response = await fetch(
    'https://api.github.com/repos/[user]/[repo]/contents/public/data/articles'
  );
  // Parse and transform GitHub response
};

// Demo data fallback
const getDemoArticles = () => [...];
```

### Data Synchronization

```javascript
// Article synchronization script
node scripts/generate-article-list.js
```

Script automatically:
1. Scans `articles/` folder
2. Loads all JSON files
3. Creates summary `articles.json`
4. Sorts by date

## Security

### XSS Prevention

- React automatically escapes outputs
- Markdown is sanitized before rendering
- No `dangerouslySetInnerHTML` without sanitization

### Content Security Policy

```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; img-src * data:; style-src 'self' 'unsafe-inline';">
```

### LocalStorage Security

- No sensitive data in localStorage
- Data validation on load
- Graceful fallback for corrupted data

## Performance and Optimization

### React Optimization

```javascript
// Component memoization
const ArticleListMemo = React.memo(ArticleList);

// useMemo for expensive calculations
const filteredArticles = useMemo(() => {
  return articles.filter(article => 
    article.title.toLowerCase().includes(searchQuery)
  );
}, [articles, searchQuery]);

// useCallback for event handlers
const handleSearch = useCallback((query) => {
  setSearchQuery(query);
}, []);
```

### Bundle Optimization

- **Code splitting**: Lazy loading for large components
- **Tree shaking**: Removal of unused code
- **Minification**: Terser for production build
- **Compression**: Gzip/Brotli on server

### Performance Monitoring

```javascript
// Web Vitals tracking
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getFCP(console.log);
getLCP(console.log);
getTTFB(console.log);
```

## Extensibility

### Adding New Component

1. Create file in `src/components/`
2. Add LESS styles to `src/styles/`
3. Integrate into App.jsx
4. Add to column management

### New Data Type

1. Define schema
2. Add localStorage key
3. Create CRUD functions
4. Integrate into UI

### Plugin System (Future)

```javascript
// Plugin API concept
class LabBlogPlugin {
  constructor(api) {
    this.api = api;
  }
  
  onInit() {}
  onArticleLoad() {}
  onEditorChange() {}
}
```

## Known Issues and Limitations

### Current Limitations

1. **LocalStorage size**: Max ~10MB data
2. **No real-time sync**: Changes not synchronized between devices
3. **Offline images**: Base64 images increase size
4. **SEO**: SPA has no server-side rendering

### Known Bugs

1. **iOS Safari**: Occasional localStorage access issues
2. **Firefox**: LESS hot reload sometimes fails
3. **Edge cases**: Very long articles may slow down editor

### Workarounds

```javascript
// iOS Safari localStorage fix
try {
  localStorage.setItem('test', 'test');
  localStorage.removeItem('test');
} catch (e) {
  // Fallback to memory storage
  window.memoryStorage = {};
}
```

## Migration and Updates

### Dependency Upgrades

```bash
# Check outdated packages
npm outdated

# Update all dependencies
npm update

# Major version updates
npm install package@latest
```

### Data Migration

```javascript
// Migration from old structure
const migrateData = () => {
  const oldData = localStorage.getItem('old-key');
  if (oldData) {
    const newData = transformData(oldData);
    localStorage.setItem('new-key', newData);
    localStorage.removeItem('old-key');
  }
};
```

### Backup and Restore

```javascript
// Export all data
const exportAllData = () => {
  const data = {
    articles: localStorage.getItem('lab-blog-drafts'),
    thoughts: localStorage.getItem('lab-blog-thoughts'),
    settings: localStorage.getItem('lab-blog-settings')
  };
  return JSON.stringify(data);
};

// Import data
const importAllData = (jsonData) => {
  const data = JSON.parse(jsonData);
  Object.entries(data).forEach(([key, value]) => {
    localStorage.setItem(`lab-blog-${key}`, value);
  });
};
```

---

## Conclusion

Lab Blog is a modern, performant, and extensible application for managing blog content. The architecture allows easy addition of new features while maintaining performance and user-friendliness. For further information, contact the development team.