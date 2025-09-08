# 5-sloupcová blogová aplikace

Moderní single-page aplikace pro tvorbu a správu článků využívající inovativní 5-sloupcovou architekturu.

## Přehled funkcionality

Tato aplikace představuje pokročilý nástroj pro tvorbu obsahu, který kombinuje výkon moderních webových technologií s intuitivním uživatelským rozhraním. Aplikace je navržena pro maximalizaci produktivity autorů prostřednictvím paralelní práce s více aspekty obsahu současně.

## Architektura aplikace

### 5-sloupcový systém

Aplikace je organizována do pěti specializovaných sloupců:

#### 1. Seznam článků (Article List)
- **Funkce**: Centrální navigační rozhraní pro správu článků
- **Možnosti**:
  - Procházení existujících článků podle data
  - Vytváření nových článků
  - Rychlý náhled metadat (název, datum, autor)
  - Filtrování podle tagů
  - Responsivní design pro mobilní zařízení

#### 2. Markdown Editor
- **Funkce**: Pokročilý editor pro tvorbu obsahu
- **Možnosti**:
  - Real-time náhled Markdown syntaxe
  - Toolbar s formátovacími nástroji
  - Vkládání obrázků (URL i soubory)
  - Syntax highlighting pro code bloky
  - Auto-save funkcionalita
  - Drag & drop pro obrázky
  - Podpora GitHub Flavored Markdown (GFM)

**Toolbar funkce:**
- **Formátování textu**: Tučné, kurzíva, přeškrtnuté
- **Strukturální elementy**: Nadpisy (H1-H6), seznamy, citáty
- **Multimédia**: Vkládání obrázků z URL nebo souborů
- **Speciální**: Horizontální čáry, code bloky, odkazy

#### 3. Zobrazení článku (Article View)
- **Funkce**: Renderování a zobrazení finálního článku
- **Možnosti**:
  - Live preview zpracovaného Markdown obsahu
  - Profesionální typografie a styling
  - Responsivní obrázky s error handling
  - Interaktivní menu pro ovládání sloupců
  - Optimalizované zobrazení pro čtení

**Styling features:**
- Tmavý režim s profesionálními barvami
- Hierarchické nadpisy s barevným rozlišením
- Syntax highlighting pro kód
- Optimalizované mezery a typography
- Hover efekty pro interaktivní elementy

#### 4. Myšlenky (Thoughts)
- **Funkce**: Systém poznámek a anotací k článkům
- **Možnosti**:
  - Vytváření poznámek spojených s konkrétními články
  - Kategorizace myšlenek podle typu
  - Rychlé vyhledávání v poznámkách
  - Timestamp pro sledování chronologie
  - Odkazy mezi poznámkami

#### 5. Metadata myšlenek (Thought Metadata)
- **Funkce**: Detailní správa a editace poznámek
- **Možnosti**:
  - Úprava obsahu poznámek
  - Nastavení priority a statusu
  - Přidávání tagů a kategorií
  - Historie změn
  - Export poznámek

## Technické vlastnosti

### Technologický stack
- **Frontend**: React 18.2.0 s moderními Hooks
- **Build tool**: Vite 5.3.0 pro rychlý development
- **Styling**: LESS 4.2.0 s modulární architekturou
- **Markdown**: React-Markdown 9.0.1 s GFM podporou
- **Ikony**: React Icons 5.5.0

### Responsivní design
- **Desktop**: Plná 5-sloupcová funkcionalita
- **Tablet**: Adaptivní layout s collapsible sloupci
- **Mobile**: Overlay systém s touch-friendly ovládáním
- **Breakpoint**: 768px pro mobile detekci

### Správa dat
- **Format**: JSON soubory pro články
- **Storage**: LocalStorage pro drafty a nastavení
- **Persistence**: Auto-save funkcionalita
- **Backup**: GitHub fallback pro načítání obsahu

## Instalace a spuštění

### Požadavky
- Node.js 16+ 
- npm nebo yarn
- Moderní webový prohlížeč

### Kroky instalace

```bash
# Klonování repozitáře
git clone [repository-url]
cd lab_blog

# Instalace závislostí
npm install

# Spuštění development serveru
npm run dev

# Build pro produkci
npm run build

# Nasazení na GitHub Pages
npm run deploy
```

### Vývojové skripty

```json
{
  "dev": "vite",              // Development server
  "build": "vite build",      // Produkční build
  "preview": "vite preview",  // Preview buildu
  "deploy": "npm run build && gh-pages -d dist"  // GitHub Pages deploy
}
```

## Používání aplikace

### Základní workflow

1. **Vytvoření článku**:
   - Klikněte na "Nový článek" v seznamu článků
   - Automaticky se otevře editor s template
   - Začněte psát obsah pomocí Markdown syntaxe

2. **Editace obsahu**:
   - Používejte toolbar pro rychlé formátování
   - Drag & drop obrázky přímo do editoru
   - Sledujte live preview v article view

3. **Správa poznámek**:
   - Vytvářejte thoughts k jednotlivým článkům
   - Organizujte pomocí tagů a priorit
   - Upravujte metadata v pravém sloupci

4. **Responzivní použití**:
   - Na mobilu přepínejte mezi sloupci pomocí menu
   - Využívejte touch gesta pro navigaci
   - Všechny funkce zůstávají dostupné

### Pokročilé funkce

#### Markdown syntax
- **Nadpisy**: `# H1`, `## H2`, `### H3` atd.
- **Formátování**: `**tučné**`, `*kurzíva*`, `~~přeškrtnuté~~`
- **Seznamy**: Číslované `1.` nebo odrážkové `- `
- **Odkazy**: `[text](URL)`
- **Obrázky**: `![alt text](URL "title")`
- **Kód**: `` `inline` `` nebo ``` bloky

#### Keyboard shortcuts
- `Ctrl/Cmd + B`: Tučné
- `Ctrl/Cmd + I`: Kurzíva
- `Ctrl/Cmd + K`: Vložit odkaz
- `Ctrl/Cmd + S`: Uložit draft

## Konfigurace

### Customizace vzhledu
Upravte soubor `src/styles/variables.less`:

```less
// Barvy
@color-primary: #1A1A1A;        // Hlavní pozadí
@color-secondary: #121212;      // Sekundární pozadí
@color-accent: #3B82F6;         // Accent barva
@color-text-primary: #FFFFFF;   // Hlavní text

// Animace
@transition-fast: 0.15s ease;
@transition-normal: 0.3s ease;

// Rozměry
@column-closed-width: 60px;
@breakpoint-tablet: 768px;
```

### GitHub Pages nasazení
Aplikace je připravena pro nasazení na GitHub Pages:

1. Vytvořte GitHub repozitář
2. Nahrajte kód
3. Spusťte `npm run deploy`
4. Aktivujte GitHub Pages v nastavení repozitáře

## Bezpečnost

### XSS ochrana
- Automatická sanitizace Markdown obsahu
- Validace URL pro obrázky
- Kontrola typů souborů při uploadu

### Soukromí dat
- Žádné odesílání dat na servery
- LocalStorage pouze pro drafty
- Všechna data zůstávají lokální

## Výkonnost

### Optimalizace
- **Lazy loading** komponent
- **Code splitting** pro vendors
- **Tree shaking** nepoužitého kódu
- **Optimalizace obrázků** s lazy loading

### Monitoring
- Console logging pro debugging
- Error boundaries pro zachycení chyb
- Performance metriky pro optimalizaci

## Řešení problémů

### Časté problémy

**Obrázky se nenačítají**:
- Zkontrolujte URL adresu
- Ověřte CORS nastavení
- Zkuste jiný formát obrázku

**Editor nereaguje**:
- Obnovte stránku (F5)
- Vyčistěte LocalStorage
- Zkontrolujte JavaScript chyby v konzoli

**Mobilní zobrazení**:
- Zkontrolujte šířku viewportu
- Otestujte touch gesta
- Ověřte responzivní breakpointy

### Debug informace

Pro získání debug informací otevřete konzoli prohlížeče:

```javascript
// Kontrola stavu aplikace
console.log('Column states:', columnStates)
console.log('Selected article:', selectedArticle)
console.log('Mobile mode:', isMobile)

// Vyčištění localStorage
localStorage.clear()
```

## Přispívání

### Vývojové postupy
1. Fork repozitáře
2. Vytvořte feature branch
3. Implementujte změny s testy
4. Vytvořte pull request

### Kódovací standardy
- ESLint konfigurace pro React
- Prettier pro formátování
- Konvence pojmenování komponent
- TypeScript ready architektura

---

*Aplikace je vyvíjena jako open-source projekt pro demonstraci moderních webových technologií a best practices v oblasti content management systémů.*