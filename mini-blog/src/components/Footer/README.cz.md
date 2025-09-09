# Footer Component

## Popis
Komponent patičky stránky s copyright informacemi a základními údaji o blogu. Obsahuje skrytý přístup k admin rozhraní.

## Funkčnost
- Zobrazuje název aplikace a popis
- Automaticky aktualizuje rok v copyright
- Podporuje lokalizaci textů přes React Intl
- Obsahuje skrytý trigger pro přístup k admin stránce
- Používá BEM metodiku pro CSS třídy

## Stav komponenty
- `secretClicks` - počítadlo kliků na skrytý trigger pro admin přístup

## Skrytá funkcionalita
- Malá tečka za copyright textem je klikatelná
- Jeden klik aktivuje přesměrování na `/admin` stránku
- Po aktivaci se počítadlo resetuje
- Trigger je skrytý (aria-hidden) před screen readery

## Props
Komponent nepřijímá žádné props - všechny texty jsou lokalizované.

## Struktura
- `footer` - hlavní kontejner patičky
- `footer__content` - wrapper pro obsah patičky
- `footer__info` - sekce s informacemi o blogu
- `footer__title` - název aplikace
- `footer__description` - popis aplikace
- `footer__copyright` - copyright sekce
- `footer__copyright-text` - copyright text
- `footer__secret-trigger` - skrytý trigger pro admin

## Závislosti
- React Intl (FormattedMessage)
- React Router Dom (useNavigate)
- Footer.css styly

## Použití
```jsx
import Footer from './components/Footer/Footer';

// V App komponentu
<Footer />
```

## Lokalizační klíče
- `app.title` - název aplikace
- `footer.description` - popis blogu
- `footer.copyright` - copyright text s rokem

## Poznámky
- Automaticky vkládá aktuální rok
- Secret trigger je téměř neviditelný (4px široký, 1px vysoký)
- Admin přístup je aktivován jediným klikem
- Komponent je plně responzivní