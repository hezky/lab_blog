# ArticleView Component

## Popis
Komponent pro zobrazení celého obsahu článku. Načítá článek podle slug parametru, zpracovává Markdown na HTML a zobrazuje ho s syntax highlighting.

## Funkčnost
- Načítá článek podle URL parametru (slug)
- Zpracovává Markdown obsah na HTML pomocí remark
- Sanitizuje HTML obsah pro bezpečnost (DOMPurify)
- Zvýrazňuje kód pomocí Prism.js
- Formátuje datum podle aktivního jazyka
- Zobrazuje loading, error a prázdné stavy
- Poskytuje navigaci zpět na seznam článků

## Props
- `fetchArticle` (Function) - funkce pro načítání článku podle slug

## Stav komponenty
- `article` - načtený článek s HTML obsahem
- `loading` - indikuje probíhající načítání
- `error` - chybová zpráva při neúspěšném načítání

## Zpracování Markdown
1. Načte článek přes fetchArticle funkci
2. Zpracuje Markdown na HTML (remark + remark-html)
3. Sanitizuje HTML (DOMPurify)
4. Uloží jako htmlContent do stavu
5. Po renderingu aplikuje Prism.js highlighting

## Podporované jazyky pro syntax highlighting
- JavaScript, TypeScript
- JSX, TSX  
- CSS, JSON
- Bash, Python

## Struktura
- `article-view` - hlavní kontejner článku
- `article-view--loading` - modifikátor pro loading stav
- `article-view--error` - modifikátor pro chybový stav
- `article-view__header` - hlavička článku
- `article-view__title` - nadpis článku
- `article-view__date` - datum publikace
- `article-view__content` - tělo článku (HTML)
- `article-view__back-link` - odkaz zpět na seznam

## Závislosti
- React Router Dom (useParams, Link)
- React Intl (FormattedMessage, useIntl)
- remark, remark-html - Markdown processing
- DOMPurify - HTML sanitization
- Prism.js - syntax highlighting
- ArticleView.css, prism-themes.css

## Použití
```jsx
import ArticleView from './components/ArticleView/ArticleView';

const fetchArticle = async (slug) => {
  // implementace načítání článku
};

<ArticleView fetchArticle={fetchArticle} />
```

## Poznámky
- Komponent automaticky načte článek podle URL
- HTML je sanitizován proti XSS útokům
- Code highlighting má krátké zpoždění pro správné načtení DOM
- Podporuje lokalizaci chybových zpráv