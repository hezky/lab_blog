# ArticleCard Component

## Popis
Komponent karty článku pro zobrazení náhledu článku se základními informacemi. Každá karta je odkaz na detail článku.

## Funkčnost
- Zobrazuje titulek, datum a popis článku
- Formátuje datum podle aktivního jazyka (CS/EN)
- Celá karta funguje jako odkaz na detail článku
- Používá semantické HTML značky (article, time)
- Implementuje BEM metodiku pro CSS třídy
- Podporuje lokalizaci přes React Intl

## Props
- `article` (Object) - objekt článku s vlastnostmi:
  - `id` (String) - unikátní identifikátor článku
  - `title` (String) - název článku
  - `date` (String) - datum publikace (ISO format)
  - `description` (String, optional) - krátký popis článku

## Funkce komponenty
- `formatDate()` - formátuje datum podle lokálního nastavení (cs-CZ / en-US)

## Struktura
- `article-card` - hlavní kontejner karty
- `article-card__link` - odkaz obalující celou kartu
- `article-card__content` - hlavní obsah karty
- `article-card__title` - nadpis článku
- `article-card__date` - datum publikace
- `article-card__excerpt` - popis článku
- `article-card__footer` - patička s odkazem "Číst více"
- `article-card__read-more` - text odkazu

## Závislosti
- React Router Dom (Link)
- React Intl (FormattedMessage, useIntl)
- ArticleCard.css styly

## Použití
```jsx
import ArticleCard from './components/ArticleCard/ArticleCard';

const article = {
  id: 'clanek-1',
  title: 'Název článku',
  date: '2025-01-01',
  description: 'Krátký popis článku...'
};

<ArticleCard article={article} />
```

## Poznámky
- Celá karta je klikatelná
- Datum se automaticky formátuje podle jazyka
- Popis je volitelný - pokud není, nezobrazí se
- Používá správný datetime atribut pro přístupnost