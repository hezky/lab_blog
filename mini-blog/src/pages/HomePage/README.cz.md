# HomePage Component

## Popis
Hlavní stránka mini-blogu s hero sekcí, dekorativní animovanou SVG grafikou a seznamem článků. Automaticky načítá články a reaguje na změny jazyka.

## Funkčnost
- Zobrazuje hero sekci s názvem a popisem blogu
- Obsahuje složitou animovanou SVG grafiku s geometrickými tvary
- Načítá seznam všech článků přes service funkci
- Reaguje na změny jazyka a znovu načte články
- Zobrazuje loading, error a prázdné stavy
- Podporuje lokalizaci všech textů

## Stav komponenty
- `articles` - pole načtených článků
- `loading` - indikuje probíhající načítání
- `error` - chybová zpráva při neúspěšném načítání

## SVG animace
Obsahuje komplexní animovanou grafiku s:
- Rotující hexagon s glow efektem (60s cyklus)
- Vnitřní rotující trojúhelník (45s cyklus)
- Orbitální kruhy s různými rychlostmi (15-25s)
- Pulzující pozadí kruhy
- Animované spojovací čáry
- Vlnovou animaci
- Blikající dekorativní tečky

## Event Listeners
- `languageChange` - reaguje na změnu jazyka a znovu načte články

## Struktura
- `home-page` - hlavní kontejner stránky
- `home-page__hero` - hero sekce s titulkem
- `home-page__title` - hlavní nadpis blogu
- `home-page__subtitle` - podnadpis/popis
- `home-page__decoration` - kontejner pro SVG
- `home-page__svg` - animovaná SVG grafika
- `home-page__articles` - sekce se seznamem článků
- `home-page__section-title` - nadpis sekce článků

## Barevná paleta SVG
- `#EF8354` - primární oranžová
- `#F7464E` - červená akcent
- `#4F5D75` - tmavě modrá
- `#2D3142` - tmavě šedá
- `#BFC0C0` - světle šedá

## Závislosti
- React Intl (FormattedMessage)
- ArticleList komponent
- fetchArticles service
- HomePage.css styly

## Použití
```jsx
import HomePage from './pages/HomePage/HomePage';

// V Router
<Route path="/" element={<HomePage />} />
```

## Lokalizační klíče
- `app.title` - název aplikace
- `app.subtitle` - popis aplikace
- `home.latestArticles` - nadpis sekce článků

## Poznámky
- SVG je plně responzivní s viewBox
- Animace jsou optimalizované pro výkon
- Komponenta se stará o cleanup event listenerů
- Používá service layer pro načítání dat