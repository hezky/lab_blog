# Technical Blog SPA

Moderní single-page aplikace technického blogu s vícesloupcovým uživatelským rozhraním.

## Instalace

```bash
npm install
```

## Vývoj

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Deployment na GitHub Pages

1. Nastavte správné jméno repozitáře v `vite.config.js` (base)
2. Spusťte deployment:

```bash
npm run deploy
```

## Konfigurace GitHub dat

V souboru `src/utils/github-fetch.js` upravte konfiguraci:

```javascript
const GITHUB_CONFIG = {
  owner: 'váš-github-username',
  repo: 'název-repozitáře',
  branch: 'main',
  dataPath: 'data'
}
```

## Struktura dat

Články jsou uloženy ve formátu JSON:

- `/data/articles.json` - seznam článků
- `/data/article-XXX.json` - obsah jednotlivých článků