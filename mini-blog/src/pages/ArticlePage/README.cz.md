# ArticlePage Component

## Popis
Stránka pro zobrazení detailu článku. Jednoducha wrapper komponenta která zapouzdřuje ArticleView komponent s příslušnou service funkcí.

## Funkčnost
- Poskytuje layout pro zobrazení detailu článku
- Předává správnou fetch funkci do ArticleView
- Zajišťuje responzivní kontejner pro článek
- Slouží jako route endpoint pro `/post/:slug`

## Architektura
Komponenta implementuje separation of concerns:
- **ArticlePage** - zodpovídá za layout a routing
- **ArticleView** - zodpovídá za zobrazení obsahu
- **fetchArticleBySlug** - zodpovídá za načítání dat

## Props
Komponent nepřijímá žádné props - vše potřebné získá z URL params.

## Struktura
- `article-page` - hlavní kontejner stránky
- `container` - responzivní wrapper pro obsah

## Závislosti
- ArticleView komponent
- fetchArticleBySlug service funkce
- ArticlePage.css styly

## Použití
```jsx
import ArticlePage from './pages/ArticlePage/ArticlePage';

// V Router
<Route path="/post/:slug" element={<ArticlePage />} />
```

## Data Flow
1. URL obsahuje slug parametr (`/post/muj-clanek`)
2. ArticleView vytáhne slug z useParams hook
3. Zavolá fetchArticleBySlug(slug) pro načtení dat
4. Zobrazí článek nebo error stav

## Poznámky
- Velmi jednoduchá komponenta s jednou zodpovědností
- Odděluje routing od zobrazování obsahu
- Umožňuje snadné testování a údržbu
- Container poskytuje konzistentní šířku napříč stránkami