# Admin Blog - Administrátorská aplikace

Administrátorská aplikace pro správu článků mini-blog aplikace. Aplikace má 3-sloupcový responsivní layout s možností editace článků.

## Struktura projektu

```
admin-blog/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/       # React komponenty (Menu, EditForm, Preview)
│   │   ├── styles/           # CSS BEM styly
│   │   ├── App.jsx           # Hlavní aplikace s 3-sloupcovým layoutem
│   │   └── index.js          # Entry point
│   └── public/
│       └── index.html        # HTML template
├── backend/                  # FastAPI backend
│   ├── app/
│   │   ├── main.py           # FastAPI aplikace
│   │   ├── routes/           # API endpointy pro CRUD operace
│   │   └── models/           # Datové modely článků
│   └── requirements.txt      # Python závislosti
├── data/                     # Data s články (kopírována z mini-blog)
├── config.json               # Konfigurace cest k mini-blog
├── package.json              # Frontend závislosti
├── vite.config.js            # Vite konfigurace
└── index.html                # HTML pro Vite
```

## Požadavky

- **Python 3.8+** (pro backend)
- **Node.js 16+** (pro frontend)
- **Funkční mini-blog aplikace** (pro synchronizaci dat)

## Instalace a spuštění

### 1. Backend (FastAPI)

```bash
# Přejděte do adresáře admin-blog
cd admin-blog

# Vytvořte Python virtuální prostředí
python -m venv venv

# Aktivujte virtuální prostředí
# Linux/Mac:
source venv/bin/activate
# Windows:
venv\\Scripts\\activate

# Nainstalujte závislosti
pip install -r backend/requirements.txt

# Spusťte backend server
cd backend
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

Backend běží na: http://localhost:8000

### 2. Frontend (React)

```bash
# V novém terminálu přejděte do admin-blog adresáře
cd admin-blog

# Nainstalujte frontend závislosti
npm install

# Spusťte frontend
npm run dev
```

Frontend běží na: http://localhost:3000

## Použití

### Synchronizace dat

1. **Při prvním spuštění** klikněte na tlačítko "Synchronizovat data" v Menu sloupci
2. Tímto se zkopírují všechny články z mini-blog aplikace do admin-blog
3. Data se synchronizují z cesty definované v `config.json`

### 3-sloupcový layout

#### Desktop (1024px+)
- **Sloupec 1 (Menu)**: Seznam článků s náhledy a tlačítko pro nový článek
- **Sloupec 2 (Editace)**: Editační formulář pro vybraný článek
- **Sloupec 3 (Náhled)**: Náhled článku v reálném čase

#### Mobil (< 1024px)
- Zobrazuje se jen jeden sloupec s tlačítky pro přepínání
- Tlačítka: "Menu" | "Editace" | "Náhled"

### Práce s články

#### Vytvoření nového článku
1. Klikněte na tlačítko "+" v Menu sloupci
2. Vyplňte povinná pole (titulek, popis, markdown obsah)
3. Volitelně vyplňte anglickou verzi
4. Klikněte "Uložit"

#### Editace článku
1. Vyberte článek ze seznamu v Menu
2. Editujte údaje ve formuláři
3. Náhled se aktualizuje v reálném čase
4. Klikněte "Uložit" nebo "Zrušit"

#### Smazání článku
1. Vyberte článek a zobrazte náhled
2. Klikněte "Smazat článek" v Náhled sloupci
3. Potvrďte smazání

## API Endpointy

- `GET /api/articles/` - Seznam všech článků
- `GET /api/articles/{id}` - Detail článku
- `POST /api/articles/` - Vytvoření nového článku
- `PUT /api/articles/{id}` - Aktualizace článku
- `DELETE /api/articles/{id}` - Smazání článku
- `GET /api/articles/sync` - Synchronizace s mini-blog

## Konfigurace

Upravte `config.json` pro nastavení cest:

```json
{
  "miniBlogPath": "../mini-blog/public/data",
  "miniBlogDataPath": "../mini-blog/public/data/articles",
  "adminDataPath": "./data",
  "server": {
    "host": "localhost",
    "port": 8000
  },
  "frontend": {
    "host": "localhost",
    "port": 3000
  }
}
```

## Funkce

### ✅ Implementováno
- 3-sloupcový responsivní layout
- CRUD operace pro články
- Synchronizace dat s mini-blog
- Česká i anglická verze článků
- Markdown editor s náhledem
- Správa tagů a kategorií
- Metadata (doba čtení)

### Technologie
- **Frontend**: React 18 + Vite + CSS BEM
- **Backend**: FastAPI + Python
- **Styling**: Stejné CSS jako mini-blog
- **Data**: JSON soubory kompatibilní s mini-blog

## Řešení problémů

### Backend se nespustí
- Zkontrolujte, zda máte aktivované virtuální prostředí
- Ověřte instalaci závislostí: `pip list`
- Zkontrolujte port 8000 (změní v config.json)

### Frontend se nespustí
- Ověřte Node.js verzi: `node --version`
- Smaže node_modules a spusťte `npm install` znovu
- Zkontrolujte port 3000

### Chyba při synchronizaci
- Ověřte cestu k mini-blog v `config.json`
- Zkontrolujte, zda mini-blog obsahuje data/articles.json
- Ujistěte se, že backend běží na portu 8000

### Články se nenačítají
- Spusťte synchronizaci dat tlačítkem "Synchronizovat data"
- Zkontrolujte backend konzoli pro chyby
- Ověřte síťová volání v browser DevTools