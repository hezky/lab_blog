# StyleSwitcher Component

## Popis
Komponent pro přepínání mezi třemi barevnými tématy aplikace. Zobrazuje barevné tečky reprezentující jednotlivá témata a ukládá výběr do localStorage.

## Funkčnost
- Poskytuje 3 přednastavená témata: Modern, Dark, Neon
- Každé téma má svou charakteristickou barvu
- Aplikuje CSS třídy na body element pro změnu tématu
- Ukládá výběr tématu do localStorage
- Poskytuje vizuální feedback pro aktivní téma

## Témata
1. **Modern** (#FF6B35) - oranžové/moderní téma
2. **Dark** (#4a4a4a) - tmavé téma
3. **Neon** (#00D9FF) - neónové/cyan téma

## Stav komponenty
- `activeTheme` - aktuálně vybrané téma ('modern', 'dark', 'gradient')

## Fungování
- Při změně tématu se odstraní všechny předchozí téma třídy
- Přidá se nová třída `theme-{název}` na body element
- Výběr se uloží do localStorage pro budoucí návštěvy

## Struktura
- `style-switcher` - hlavní kontejner
- `style-switcher__container` - wrapper pro tlačítka
- `style-switcher__dot` - jednotlivé barevné tečky/tlačítka
- `style-switcher__dot--active` - modifikátor aktivního tématu

## CSS třídy pro témata
- `theme-modern` - moderní téma
- `theme-dark` - tmavé téma
- `theme-gradient` - neonové téma

## Závislosti
- StyleSwitcher.css styly

## Použití
```jsx
import StyleSwitcher from './components/StyleSwitcher/StyleSwitcher';

<StyleSwitcher />
```

## Přístupnost
- `aria-label` s popisem akce pro každé tlačítko
- `title` tooltip s názvem tématu
- Sémantická button tlačítka

## Poznámky
- Defaultní téma je 'modern'
- Témata jsou uložena v localStorage pod klíčem 'selectedTheme'
- Barevné tečky mají barvu odpovídající tématu
- Změna tématu je okamžitá bez refresh stránky