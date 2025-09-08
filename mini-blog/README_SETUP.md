# Mini Blog - Nastavení

## 🚀 Rychlý start

### 1. Struktura článků

Články jsou uloženy lokálně v adresáři `public/data/`:

```
public/
└── data/
    ├── articles.json      # Seznam všech článků
    └── articles/          # Složka s jednotlivými články
        ├── article-001.json
        ├── article-002.json
        └── ...
```

### 2. Formát článků

#### articles.json
Obsahuje seznam všech článků s metadaty:

```json
[
  {
    "id": "article-001",
    "title": "Název článku",
    "date": "2024-01-15",
    "filename": "articles/article-001.json",
    "description": "Krátký popis článku",
    "tags": ["tag1", "tag2"],
    "category": "kategorie",
    "metadata": {
      "readingTime": "5 min"
    }
  }
]
```

#### Jednotlivé články (article-XXX.json)
Každý článek obsahuje plný obsah v Markdown formátu:

```json
{
  "id": "article-001",
  "title": "Název článku",
  "date": "2024-01-15",
  "description": "Krátký popis článku",
  "tags": ["tag1", "tag2"],
  "category": "kategorie",
  "markdown": "# Název článku\n\nObsah článku v Markdown formátu...",
  "metadata": {
    "author": "Autor článku",
    "readingTime": "5 min"
  }
}
```

### 3. Spuštění aplikace

```bash
# Instalace závislostí
npm install

# Spuštění vývojového serveru
npm run dev

# Build pro produkci
npm run build
```

## 📝 Poznámky

- Aplikace načítá články z lokálního adresáře `public/data/`
- Články jsou ve formátu JSON s Markdown obsahem
- Články jsou automaticky řazeny podle data (nejnovější první)
- Pro přidání nového článku:
  1. Vytvořte nový JSON soubor v `public/data/articles/`
  2. Přidejte odkaz na článek do `public/data/articles.json`

## 🎨 Úprava vzhledu

- Barevná paleta je definována v `src/styles/global.css`
- Každá komponenta má vlastní CSS soubor s BEM metodikou
- Responzivní breakpointy: 768px (tablet), 1024px (desktop)

## 🔧 Technologie

- React 18
- React Router 6
- Vite
- Axios (pro načítání JSON souborů)
- Remark (Markdown processing)
- DOMPurify (HTML sanitization)