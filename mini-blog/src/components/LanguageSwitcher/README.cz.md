# LanguageSwitcher Component

## Popis
Komponent pro přepínání jazyků mezi češtinou a angličtinou. Zobrazuje vlajku aktuálního jazyka a ukládá výběr do localStorage.

## Funkčnost
- Přepíná mezi češtinou (cs) a angličtinou (en)
- Zobrazuje odpovídající vlajku (česká/britská)
- Ukládá výběr jazyka do localStorage
- Nastavuje lang atribut na HTML elementu
- Vyvolává custom event 'languageChange'
- Poskytuje přístupnostní labely a tooltips

## Stav komponenty
- `currentLanguage` - aktuálně vybraný jazyk ('cs' nebo 'en')

## Persitence dat
- Jazyk se ukládá do `localStorage.setItem('selectedLanguage')`
- Při načtení se obnoví uložený jazyk nebo defaultní 'en'
- Synchronizace mezi tabs přes custom event

## SVG vlajky
- **Česká vlajka** - červeno-bílá s modrým trojúhelníkem
- **Britská vlajka** - Union Jack s přesnými proporcemi a barvami

## Struktura
- `language-switcher` - hlavní button kontejner
- `language-switcher__flag-container` - kontejner pro vlajku
- `language-switcher__flag-container--active` - modifikátor aktivního stavu
- `language-switcher__flag` - SVG vlajka
- `language-switcher__code` - kód jazyka (CS/EN)

## Events
- `click` - přepne jazyk
- `languageChange` - custom event vyvolaný při změně

## Závislosti
- LanguageSwitcher.css styly

## Použití
```jsx
import LanguageSwitcher from './components/LanguageSwitcher/LanguageSwitcher';

<LanguageSwitcher />
```

## Přístupnost
- `aria-label` s informací o akci
- `title` tooltip s popisem akce v odpovídajícím jazyce
- Sémantický button element

## Poznámky
- Defaultní jazyk je angličtina
- Vlajky jsou vytvořené pomocí SVG pro perfektní škálovatelnost
- Event languageChange umožňuje ostatním komponentům reagovat na změnu