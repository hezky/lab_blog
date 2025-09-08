# 5-Column Blog Application

Modern single-page application for article creation and management utilizing innovative 5-column architecture.

## Functionality Overview

This application represents an advanced content creation tool that combines the power of modern web technologies with an intuitive user interface. The application is designed to maximize author productivity through parallel work with multiple aspects of content simultaneously.

## Application Architecture

### 5-Column System

The application is organized into five specialized columns:

#### 1. Article List
- **Function**: Central navigation interface for article management
- **Capabilities**:
  - Browse existing articles by date
  - Create new articles
  - Quick metadata preview (title, date, author)
  - Filter by tags
  - Responsive design for mobile devices

#### 2. Markdown Editor
- **Function**: Advanced editor for content creation
- **Capabilities**:
  - Real-time Markdown syntax preview
  - Toolbar with formatting tools
  - Image insertion (URL and files)
  - Syntax highlighting for code blocks
  - Auto-save functionality
  - Drag & drop for images
  - GitHub Flavored Markdown (GFM) support

**Toolbar Features:**
- **Text formatting**: Bold, italic, strikethrough
- **Structural elements**: Headings (H1-H6), lists, quotes
- **Multimedia**: Image insertion from URL or files
- **Special**: Horizontal rules, code blocks, links

#### 3. Article View
- **Function**: Rendering and display of final article
- **Capabilities**:
  - Live preview of processed Markdown content
  - Professional typography and styling
  - Responsive images with error handling
  - Interactive menu for column control
  - Optimized display for reading

**Styling Features:**
- Dark mode with professional colors
- Hierarchical headings with color distinction
- Syntax highlighting for code
- Optimized spacing and typography
- Hover effects for interactive elements

#### 4. Thoughts
- **Function**: Note-taking and annotation system for articles
- **Capabilities**:
  - Create notes linked to specific articles
  - Categorize thoughts by type
  - Quick search within notes
  - Timestamp for chronology tracking
  - Links between notes

#### 5. Thought Metadata
- **Function**: Detailed note management and editing
- **Capabilities**:
  - Edit note content
  - Set priority and status
  - Add tags and categories
  - Change history
  - Export notes

## Technical Features

### Technology Stack
- **Frontend**: React 18.2.0 with modern Hooks
- **Build tool**: Vite 5.3.0 for fast development
- **Styling**: LESS 4.2.0 with modular architecture
- **Markdown**: React-Markdown 9.0.1 with GFM support
- **Icons**: React Icons 5.5.0

### Responsive Design
- **Desktop**: Full 5-column functionality
- **Tablet**: Adaptive layout with collapsible columns
- **Mobile**: Overlay system with touch-friendly controls
- **Breakpoint**: 768px for mobile detection

### Data Management
- **Format**: JSON files for articles
- **Storage**: LocalStorage for drafts and settings
- **Persistence**: Auto-save functionality
- **Backup**: GitHub fallback for content loading

## Installation and Setup

### Requirements
- Node.js 16+ 
- npm or yarn
- Modern web browser

### Installation Steps

```bash
# Clone repository
git clone [repository-url]
cd lab_blog

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Deploy to GitHub Pages
npm run deploy
```

### Development Scripts

```json
{
  "dev": "vite",              // Development server
  "build": "vite build",      // Production build
  "preview": "vite preview",  // Preview build
  "deploy": "npm run build && gh-pages -d dist"  // GitHub Pages deploy
}
```

## Using the Application

### Basic Workflow

1. **Creating an Article**:
   - Click "New Article" in the article list
   - Editor automatically opens with template
   - Start writing content using Markdown syntax

2. **Editing Content**:
   - Use toolbar for quick formatting
   - Drag & drop images directly into editor
   - Monitor live preview in article view

3. **Managing Notes**:
   - Create thoughts for individual articles
   - Organize using tags and priorities
   - Edit metadata in the right column

4. **Responsive Usage**:
   - Switch between columns using menu on mobile
   - Utilize touch gestures for navigation
   - All features remain available

### Advanced Features

#### Markdown Syntax
- **Headings**: `# H1`, `## H2`, `### H3` etc.
- **Formatting**: `**bold**`, `*italic*`, `~~strikethrough~~`
- **Lists**: Numbered `1.` or bulleted `- `
- **Links**: `[text](URL)`
- **Images**: `![alt text](URL "title")`
- **Code**: `` `inline` `` or ``` blocks

#### Keyboard Shortcuts
- `Ctrl/Cmd + B`: Bold
- `Ctrl/Cmd + I`: Italic
- `Ctrl/Cmd + K`: Insert link
- `Ctrl/Cmd + S`: Save draft

## Configuration

### Appearance Customization
Edit the file `src/styles/variables.less`:

```less
// Colors
@color-primary: #1A1A1A;        // Main background
@color-secondary: #121212;      // Secondary background
@color-accent: #3B82F6;         // Accent color
@color-text-primary: #FFFFFF;   // Primary text

// Animations
@transition-fast: 0.15s ease;
@transition-normal: 0.3s ease;

// Dimensions
@column-closed-width: 60px;
@breakpoint-tablet: 768px;
```

### GitHub Pages Deployment
The application is ready for GitHub Pages deployment:

1. Create GitHub repository
2. Upload code
3. Run `npm run deploy`
4. Activate GitHub Pages in repository settings

## Security

### XSS Protection
- Automatic Markdown content sanitization
- URL validation for images
- File type checking on upload

### Data Privacy
- No data sent to servers
- LocalStorage only for drafts
- All data remains local

## Performance

### Optimizations
- **Lazy loading** of components
- **Code splitting** for vendors
- **Tree shaking** of unused code
- **Image optimization** with lazy loading

### Monitoring
- Console logging for debugging
- Error boundaries for error catching
- Performance metrics for optimization

## Troubleshooting

### Common Issues

**Images not loading**:
- Check URL address
- Verify CORS settings
- Try different image format

**Editor not responding**:
- Refresh page (F5)
- Clear LocalStorage
- Check JavaScript errors in console

**Mobile display**:
- Check viewport width
- Test touch gestures
- Verify responsive breakpoints

### Debug Information

To get debug information, open browser console:

```javascript
// Check application state
console.log('Column states:', columnStates)
console.log('Selected article:', selectedArticle)
console.log('Mobile mode:', isMobile)

// Clear localStorage
localStorage.clear()
```

## Contributing

### Development Procedures
1. Fork repository
2. Create feature branch
3. Implement changes with tests
4. Create pull request

### Coding Standards
- ESLint configuration for React
- Prettier for formatting
- Component naming conventions
- TypeScript ready architecture

---

*The application is developed as an open-source project to demonstrate modern web technologies and best practices in content management systems.*