# Header Component

## Popis
Hlavní komponent hlavičky stránky pro mini-blog. Obsahuje název blogu jako odkaz na domovskou stránku a hlavní navigaci s jazykovým přepínačem.

## Funkčnost
- Zobrazuje název aplikace jako klikatelný odkaz na domovskou stránku
- Poskytuje hlavní navigaci s odkazem na články
- Integruje jazykový přepínač pro vícejazyčnou podporu
- Používá React Intl pro lokalizaci textů
- Implementuje BEM metodiku pro CSS třídy

## Props
Komponent nepřijímá žádné props - všechny texty jsou lokalizované přes React Intl.

## Struktura
- `header` - hlavní kontejner s BEM třídou
- `header__inner` - vnitřní wrapper pro flexbox layout
- `header__logo` - oblast loga/názvu
- `header__title` - nadpis s názvem aplikace
- `header__nav` - navigační oblast
- `header__nav-link` - jednotlivé navigační odkazy

## Závislosti
- React Router Dom (Link)
- React Intl (FormattedMessage)
- LanguageSwitcher komponent
- Header.css styly

## Použití
```jsx
import Header from './components/Header/Header';

// V App komponentu
<Header />
```

## Poznámky
- Komponent je plně responzivní
- Dodržuje přístupnostní standardy (aria-label)
- Používá semantické HTML značky