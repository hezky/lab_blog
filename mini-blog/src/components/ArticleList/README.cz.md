# ArticleList Component

## Popis
Komponent pro zobrazování seznamu článků v podobě karet. Zpracovává různé stavy - načítání, chybu a prázdný seznam.

## Funkčnost
- Zobrazuje seznam článků pomocí ArticleCard komponentů
- Vykresluje skeleton loading state během načítání
- Zobrazuje chybovou zprávu při neúspěšném načítání
- Zobrazuje prázdný stav když nejsou k dispozici žádné články
- Používa BEM metodiku pro CSS třídy

## Props
- `articles` (Array) - pole objektů článků k zobrazení
- `loading` (Boolean) - indikuje zda probíhá načítání dat
- `error` (String) - chybová zpráva při neúspěšném načítání

## Stavy komponentu
1. **Loading state** - zobrazuje 6 skeleton karet
2. **Error state** - zobrazuje chybovou zprávu s popisem problému
3. **Empty state** - zobrazuje zprávu o prázdném seznamu
4. **Normal state** - zobrazuje seznam ArticleCard komponentů

## Struktura
- `article-list` - hlavní kontejner
- `article-list--loading` - modifikátor pro loading stav
- `article-list--error` - modifikátor pro chybový stav
- `article-list--empty` - modifikátor pro prázdný stav
- `article-list__skeleton` - skeleton kontejner
- `article-list__error-message` - kontejner chybové zprávy
- `article-list__empty-message` - kontejner prázdné zprávy

## Závislosti
- ArticleCard komponent
- ArticleList.css styly

## Použití
```jsx
import ArticleList from './components/ArticleList/ArticleList';

const articles = [
  { slug: 'clanek-1', title: 'Název', date: '2025-01-01', ... }
];

<ArticleList 
  articles={articles}
  loading={false}
  error={null}
/>
```

## Poznámky
- Komponent je plně responzivní
- Skeleton má fixní výšku 200px
- Chybové zprávy jsou v češtině