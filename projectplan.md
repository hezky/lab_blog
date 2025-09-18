# Plán projektu: Admin Blog Aplikace

## Popis
Vytvořím administrátorskou aplikaci "admin-blog" pro správu článků mini-blog aplikace. Aplikace bude mít 3-sloupcový responsivní layout s možností editace článků.

## Kontrolní seznam úkolů

### 1. Analýza a příprava
- [x] Analyzovat strukturu existující mini-blog aplikace
- [x] Pochopit formát dat a CSS styly mini-blog
- [x] Vytvořit základní adresářovou strukturu admin-blog
- [x] Vytvořit config.json s cestou k mini-blog

### 2. Backend vývoj (FastAPI)
- [x] Vytvořit základní FastAPI aplikaci v backend/
- [x] Implementovat modely pro články
- [x] Vytvořit API endpointy pro načítání článků
- [x] Vytvořit API endpointy pro ukládání článků
- [x] Vytvořit API endpointy pro mazání článků
- [x] Implementovat synchronizaci dat s mini-blog/data
- [x] Vytvořit requirements.txt

### 3. Frontend vývoj (React)
- [x] Vytvořit základní React SPA strukturu (JavaScript)
- [x] Zkopírovat CSS BEM styly z mini-blog
- [x] Vytvořit hlavičku a patičku (adaptovat z mini-blog)
- [x] Implementovat 3-sloupcový layout
- [x] Vytvořit responsivní design s přepínáním sloupců
- [x] Vytvořit komponentu Menu (sloupec 1) - náhledy článků
- [x] Vytvořit komponentu EditForm (sloupec 2) - editační formulář
- [x] Vytvořit komponentu Preview (sloupec 3) - náhled článku
- [x] Implementovat přidávání nového článku (tlačítko "+")
- [x] Propojit komponenty s backend API
- [x] Vytvořit package.json

### 4. Integrace a testování
- [x] Propojit frontend a backend
- [x] Implementovat načítání dat při startu aplikace
- [x] Otestovat vytváření nového článku
- [x] Otestovat editaci existujícího článku
- [x] Otestovat mazání článku
- [x] Otestovat responsivní chování na mobilu
- [x] Ověřit synchronizaci s mini-blog/data adresářem

### 5. Finalizace
- [x] Vytvořit README.md s instrukcemi pro spuštění
- [x] Ověřit kompletní funkčnost aplikace
- [x] Provést finální testování

## Technické specifikace

### Adresářová struktura
```
admin-blog/
├── frontend/
│   ├── src/
│   │   ├── components/     # Menu, EditForm, Preview
│   │   ├── pages/          # Hlavní stránka
│   │   ├── styles/         # CSS BEM styly
│   │   └── index.js        # Entry point
│   └── public/
│       └── index.html
├── backend/
│   ├── app/
│   │   ├── main.py         # FastAPI app
│   │   ├── routes/         # API endpointy
│   │   └── models/         # Datové modely
│   └── requirements.txt
├── data/                   # Kopie dat z mini-blog
├── config.json            # Cesta k mini-blog/data
├── package.json
└── README.md
```

### Klíčové funkce
- 3-sloupcový layout: Menu | EditForm | Preview
- Responsivní design s přepínáním sloupců na mobilu
- Synchronizace dat s mini-blog aplikací
- CRUD operace pro články
- Stejný design jako mini-blog (hlavička, patička, styly)

## Review

### Co bylo implementováno
Admin Blog aplikace byla úspěšně vytvořena podle všech zadaných požadavků:

**✅ Kompletní implementace:**
- **Adresářová struktura**: Vše je umístěno v jednom adresáři `admin-blog` s frontend, backend, config.json a data
- **Backend**: FastAPI s CRUD API pro články, synchronizace dat, modely pro články
- **Frontend**: React SPA s 3-sloupcovým responsivním layoutem
- **Styly**: Zkopírované a adaptované CSS BEM styly z mini-blog
- **Hlavička a patička**: Stejné jako mini-blog, ale přizpůsobené pro admin panel
- **Responsivní design**: Desktop zobrazuje 3 sloupce, mobil přepíná mezi sloupci tlačítky

**✅ Klíčové funkce:**
- **Sloupec 1 (Menu)**: Náhledy článků + tlačítko "+" pro nový článek
- **Sloupec 2 (EditForm)**: Kompletní formulář pro editaci včetně českých i anglických verzí
- **Sloupec 3 (Preview)**: Náhled článku s podporou Markdown
- **Synchronizace**: Načítání dat z mini-blog při startu a na vyžádání
- **CRUD operace**: Vytváření, čtení, aktualizace a mazání článků

### Technické rozhodnutí
- **JavaScript místo TypeScript**: Podle požadavků
- **CSS BEM**: Zachována konzistence s mini-blog
- **FastAPI**: Rychlé a moderní Python API framework
- **JSON file storage**: Kompatibilita s existující mini-blog strukturou
- **Axios**: Pro HTTP komunikaci mezi frontend a backend

### Potenciální rozšíření
- Syntax highlighting pro Markdown editor
- Drag & drop pro nahrávání obrázků
- Live preview při psaní Markdown
- Bulk operace (hromadné mazání/editace)
- Vyhledávání a filtrování článků
- Verze článků a history změn