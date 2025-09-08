# Technická příručka - Lab Blog

## Obsah

1. [Přehled architektury](#přehled-architektury)
2. [Technologický stack](#technologický-stack)
3. [Struktura projektu](#struktura-projektu)
4. [Komponenty aplikace](#komponenty-aplikace)
5. [Datový model](#datový-model)
6. [State management](#state-management)
7. [Build a nasazení](#build-a-nasazení)
8. [Vývojové prostředí](#vývojové-prostředí)
9. [API a datové toky](#api-a-datové-toky)
10. [Bezpečnost](#bezpečnost)
11. [Výkon a optimalizace](#výkon-a-optimalizace)
12. [Rozšiřitelnost](#rozšiřitelnost)
13. [Známé problémy a omezení](#známé-problémy-a-omezení)
14. [Migrace a aktualizace](#migrace-a-aktualizace)

## Přehled architektury

Lab Blog je Single Page Application (SPA) postavená na moderním React stacku. Aplikace běží výhradně na klientovi bez potřeby backendového serveru.

### Architektonické principy

- **Client-side rendering**: Veškerá logika běží v prohlížeči
- **Component-based**: Modulární React komponenty
- **State-driven**: Centralizovaná správa stavu
- **Responsive-first**: Adaptivní design pro všechna zařízení
- **Progressive enhancement**: Základní funkcionalita funguje všude

### Hlavní architektonické rozhodnutí

1. **Bez routingu**: Aplikace nepoužívá React Router - vše je v jedné stránce
2. **LocalStorage persistence**: Data se ukládají lokálně v prohlížeči
3. **JSON datový formát**: Články a metadata v JSON
4. **CSS-in-JS přes LESS**: Stylování pomocí LESS preprocesoru
5. **Vite build tool**: Rychlý development a optimalizované produkční buildy

## Technologický stack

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

### Technologie v detailu

- **React 18.2**: Využívá Concurrent Features a automatické batching
- **Vite 4.4**: Lightning-fast HMR a optimalizované buildy
- **LESS 4.2**: Pokročilé CSS features s proměnnými a mixiny
- **React Markdown 9**: Bezpečné renderování Markdown obsahu
- **React Icons 4.11**: Optimalizované SVG ikony

## Struktura projektu

```
lab_blog/
├── public/
│   └── data/
│       ├── articles.json         # Seznam článků
│       └── articles/            # JSON soubory článků
│           ├── article-001.json
│           ├── article-002.json
│           └── ...
├── src/
│   ├── App.jsx                  # Hlavní aplikační komponenta
│   ├── main.jsx                 # React entry point
│   ├── components/              # React komponenty
│   │   ├── ArticleList.jsx      # Seznam článků
│   │   ├── ArticleView.jsx      # Zobrazení článku
│   │   ├── MarkdownEditor.jsx   # Editor s preview
│   │   ├── MenuView.jsx         # Centrální menu
│   │   ├── Thoughts.jsx         # Správa myšlenek
│   │   └── ThoughtMetadata.jsx  # Metadata editor
│   ├── styles/                  # LESS styly
│   │   ├── layout.less          # Globální layout
│   │   └── [component].less     # Komponenty styly
│   └── utils/                   # Pomocné funkce
│       └── imageUtils.js        # Práce s obrázky
├── scripts/
│   └── generate-article-list.js # Generátor seznamu
├── vite.config.js               # Vite konfigurace
├── package.json                 # NPM dependencies
└── projectplan.md              # Projektová dokumentace
```

## Komponenty aplikace

### App.jsx - Hlavní komponenta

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

**Zodpovědnosti:**
- Správa globálního stavu aplikace
- Koordinace mezi komponentami
- Responsivní layout management
- LocalStorage persistence

### ArticleList.jsx - Seznam článků

**Funkce:**
- Načítání článků z JSON
- Fallback na GitHub API
- Real-time vyhledávání
- Stránkování (20 článků/stránka)
- Vizuální indikátory nových článků

**State:**
```javascript
const [articles, setArticles] = useState([]);
const [filteredArticles, setFilteredArticles] = useState([]);
const [searchQuery, setSearchQuery] = useState('');
const [currentPage, setCurrentPage] = useState(1);
const [isLoading, setIsLoading] = useState(true);
```

### MarkdownEditor.jsx - Editor článků

**Funkce:**
- Live preview Markdown
- Import/Export JSON
- Drag & drop obrázků
- Word/character counter
- Auto-save do localStorage

**Integrace:**
```javascript
// Image handling
const handleImageUpload = async (file) => {
  const base64 = await convertToBase64(file);
  insertImageToMarkdown(base64, file.name);
};
```

### MenuView.jsx - Kontrolní centrum

**Funkce:**
- Toggle Eye mode
- Správa viditelnosti sloupců
- Adaptivní UI podle Eye mode
- Mobilní responsivita

### ArticleView.jsx - Zobrazení článků

**Funkce:**
- Markdown rendering s GFM
- Responsivní obrázky
- Code highlighting
- Sanitizace HTML

**Markdown konfigurace:**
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

**Funkce:**
- CRUD operace pro myšlenky
- Priority management
- Tag system
- Metadata editing
- LocalStorage persistence

## Datový model

### Article Schema

```typescript
interface Article {
  id: string;              // Unikátní identifikátor
  title: string;           // Název článku
  date: string;            // ISO datum (YYYY-MM-DD)
  description: string;     // Krátký popis
  tags: string[];          // Pole tagů
  category: string;        // Kategorie článku
  markdown: string;        // Markdown obsah
  metadata?: {
    author?: string;       // Autor článku
    readingTime?: string;  // Odhadovaná doba čtení
    [key: string]: any;    // Další metadata
  }
}
```

### Thought Schema

```typescript
interface Thought {
  id: string;              // UUID
  text: string;            // Obsah myšlenky
  priority: 'high' | 'medium' | 'low';
  timestamp: number;       // Unix timestamp
  articleId: string;       // Reference na článek
  tags?: string[];         // Tagy myšlenky
  author?: string;         // Autor myšlenky
  notes?: string;          // Dodatečné poznámky
}
```

### LocalStorage Structure

```javascript
// Články
localStorage.setItem('lab-blog-drafts', JSON.stringify(drafts));

// Myšlenky
localStorage.setItem('lab-blog-thoughts', JSON.stringify(thoughts));

// Nastavení
localStorage.setItem('lab-blog-settings', JSON.stringify({
  eyeMode: boolean,
  columns: ColumnsState,
  lastSelectedArticle: string
}));
```

## State Management

### Globální state v App.jsx

```javascript
// Hlavní state objekty
const [columns, setColumns] = useState(defaultColumns);
const [eyeMode, setEyeMode] = useState(false);
const [selectedArticle, setSelectedArticle] = useState(null);
const [isCreatingNew, setIsCreatingNew] = useState(false);
const [thoughts, setThoughts] = useState([]);
const [isMobile, setIsMobile] = useState(false);
```

### State flow

1. **Uni-directional data flow**: Props down, events up
2. **LocalStorage sync**: Automatické ukládání kritických dat
3. **Optimistic updates**: UI se aktualizuje okamžitě
4. **Error boundaries**: Graceful error handling

### Context vs Props

Aplikace používá prop drilling místo Context API pro:
- Lepší výkon (méně re-renderů)
- Explicitní data flow
- Jednodušší debugging

## Build a nasazení

### Development

```bash
# Instalace závislostí
npm install

# Spuštění dev serveru
npm run dev
# Server běží na http://localhost:5173
```

### Production Build

```bash
# Vytvoření produkčního buildu
npm run build

# Preview produkčního buildu
npm run preview
```

### GitHub Pages Deployment

```bash
# Automatický deployment
npm run deploy
```

**Deployment proces:**
1. Build aplikace s base path `/lab_blog/`
2. Kopírování `dist/index.html` do `dist/404.html`
3. Push do `gh-pages` branch
4. GitHub Pages automaticky hostuje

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

## Vývojové prostředí

### Doporučené nástroje

- **VS Code** s extensions:
  - ES7+ React/Redux/React-Native snippets
  - Prettier - Code formatter
  - ESLint
  - LESS IntelliSense

### Development workflow

1. **Feature branches**: Vývoj na oddělených větvích
2. **Hot Module Replacement**: Okamžité změny bez refreshe
3. **LESS watching**: Automatická kompilace stylů
4. **React DevTools**: Debugging komponent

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

## API a datové toky

### Načítání článků

```javascript
// Primární zdroj - lokální JSON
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

### Data synchronizace

```javascript
// Synchronizace článků script
node scripts/generate-article-list.js
```

Script automaticky:
1. Skenuje složku `articles/`
2. Načte všechny JSON soubory
3. Vytvoří souhrnný `articles.json`
4. Seřadí podle data

## Bezpečnost

### XSS prevence

- React automaticky escapuje výstupy
- Markdown je sanitizován před renderingem
- Žádné `dangerouslySetInnerHTML` bez sanitizace

### Content Security Policy

```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; img-src * data:; style-src 'self' 'unsafe-inline';">
```

### LocalStorage bezpečnost

- Žádné citlivé údaje v localStorage
- Validace dat při načítání
- Graceful fallback při poškozených datech

## Výkon a optimalizace

### React optimalizace

```javascript
// Memoizace komponent
const ArticleListMemo = React.memo(ArticleList);

// useMemo pro náročné výpočty
const filteredArticles = useMemo(() => {
  return articles.filter(article => 
    article.title.toLowerCase().includes(searchQuery)
  );
}, [articles, searchQuery]);

// useCallback pro event handlery
const handleSearch = useCallback((query) => {
  setSearchQuery(query);
}, []);
```

### Bundle optimalizace

- **Code splitting**: Lazy loading pro velké komponenty
- **Tree shaking**: Odstranění nepoužitého kódu
- **Minifikace**: Terser pro produkční build
- **Compression**: Gzip/Brotli na serveru

### Performance monitoring

```javascript
// Web Vitals tracking
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getFCP(console.log);
getLCP(console.log);
getTTFB(console.log);
```

## Rozšiřitelnost

### Přidání nové komponenty

1. Vytvořte soubor v `src/components/`
2. Přidejte LESS styly do `src/styles/`
3. Integrujte do App.jsx
4. Přidejte do column managementu

### Nový datový typ

1. Definujte schema
2. Přidejte localStorage klíč
3. Vytvořte CRUD funkce
4. Integrujte do UI

### Plugin systém (budoucnost)

```javascript
// Koncept plugin API
class LabBlogPlugin {
  constructor(api) {
    this.api = api;
  }
  
  onInit() {}
  onArticleLoad() {}
  onEditorChange() {}
}
```

## Známé problémy a omezení

### Současná omezení

1. **Velikost localStorage**: Max ~10MB dat
2. **Bez real-time sync**: Změny nejsou synchronizovány mezi zařízeními
3. **Offline images**: Base64 obrázky zvětšují velikost
4. **SEO**: SPA nemá server-side rendering

### Známé bugy

1. **iOS Safari**: Occasional localStorage přístupové problémy
2. **Firefox**: LESS hot reload někdy nefunguje
3. **Edge případy**: Velmi dlouhé články mohou zpomalit editor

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

## Migrace a aktualizace

### Upgrade závislostí

```bash
# Check outdated packages
npm outdated

# Update všech dependencies
npm update

# Major version updates
npm install package@latest
```

### Migrace dat

```javascript
// Migrace ze staré struktury
const migrateData = () => {
  const oldData = localStorage.getItem('old-key');
  if (oldData) {
    const newData = transformData(oldData);
    localStorage.setItem('new-key', newData);
    localStorage.removeItem('old-key');
  }
};
```

### Backup a restore

```javascript
// Export všech dat
const exportAllData = () => {
  const data = {
    articles: localStorage.getItem('lab-blog-drafts'),
    thoughts: localStorage.getItem('lab-blog-thoughts'),
    settings: localStorage.getItem('lab-blog-settings')
  };
  return JSON.stringify(data);
};

// Import dat
const importAllData = (jsonData) => {
  const data = JSON.parse(jsonData);
  Object.entries(data).forEach(([key, value]) => {
    localStorage.setItem(`lab-blog-${key}`, value);
  });
};
```

---

## Závěr

Lab Blog je moderní, výkonná a rozšiřitelná aplikace pro správu blogového obsahu. Architektura umožňuje snadné přidávání nových funkcí při zachování výkonu a uživatelské přívětivosti. Pro další informace kontaktujte vývojový tým.