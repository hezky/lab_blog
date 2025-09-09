# AdminPage Component

## Popis
Tajná admin stránka pro vytváření nových článků. Přístupná pouze přes skrytý trigger v patičce. Poskytuje formulář pro vytvoření vícejazyčného článku a exportuje JSON soubory.

## Funkčnost
- Formulář pro vytváření vícejazyčných článků (CS/EN)
- Automatické generování článku ID s časovým razítkem
- Export dvou JSON souborů: articles.json a {articleId}.json
- Validace povinných polí
- Lokalizace všech textů přes React Intl
- Reset formuláře po úspěšném exportu

## Stav komponenty
- `formData` - objekt s daty formuláře obsahující všechna pole

## Pole formuláře
### Základní informace
- `title` / `titleEn` - název článku v češtině/angličtině
- `description` / `descriptionEn` - popis článku

### Kategorizace
- `tags` / `tagsEn` - štítky oddělené čárkami
- `category` / `categoryEn` - kategorie článku

### Obsah
- `markdown` / `markdownEn` - Markdown obsah článku

### Metadata
- `author` - autor (defaultní: "Mini Blog Team")
- `readingTime` - doba čtení (defaultní: "5 min")

## Klíčové funkce
- `generateArticleId()` - generuje unikátní ID článku
- `formatTags()` - zpracovává štítky z řetězce na pole
- `getCurrentDate()` - vrací dnešní datum v ISO formátu
- `createArticleListItem()` - vytváří záznam pro articles.json
- `createArticleFile()` - vytváří kompletní článek soubor
- `downloadFile()` - stáhne JSON soubor do computeru

## Export proces
1. Generuje unikátní ID článku
2. Načte aktuální articles.json ze serveru
3. Přidá nový článek na začátek seznamu
4. Stáhne aktualizovaný articles.json
5. Stáhne soubor s obsahem článku
6. Resetuje formulář

## Struktura
- `admin-page` - hlavní kontejner stránky
- `admin-page__header` - hlavička s názvem a navigací
- `admin-page__title` - hlavní nadpis
- `admin-page__back-link` - odkaz zpět na domovskou stránku
- `admin-form` - hlavní formulář
- `form-section` - sekce formuláře
- `form-row` - řádek s polями
- `form-group` - skupina pole s labelem
- `admin-form__actions` - tlačítka akce

## Závislosti
- React Intl (FormattedMessage, useIntl)
- React Router Dom (Link)
- AdminPage.css styly

## Použití
```jsx
import AdminPage from './pages/AdminPage/AdminPage';

// V Router (skrytá route)
<Route path="/admin" element={<AdminPage />} />
```

## Bezpečnost
- Stránka je skrytá, přístupná pouze přes trigger
- Neobsahuje žádné citlivé operace na serveru
- Pouze generuje a stahuje JSON soubory lokálně

## Poznámky
- Všechna povinná pole jsou označená hvězdičkou (*)
- Formulář podporuje plnou lokalizaci
- ID článků obsahují časové razítko pro unikátnost
- Soubory se stahují přímo do Downloads složky