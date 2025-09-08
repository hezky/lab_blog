# 📚 Dokumentace .gitignore souboru

Tento dokument vysvětluje jednotlivé řádky v našem .gitignore souboru a jejich význam pro Vite + React projekt.

## 🔍 Co je .gitignore?

`.gitignore` je speciální soubor, který říká Gitu, které soubory a složky má ignorovat a nesledovat. Tyto soubory se nikdy nepřidají do Git repository, ani když použijete `git add .`.

---

## 📝 Analýza jednotlivých řádků

### 1. Dependencies (Závislosti)

```gitignore
# Dependencies
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
```

#### `node_modules/`
- **Technologie:** npm, yarn, pnpm (package managery pro Node.js)
- **Účel:** Obsahuje všechny nainstalované závislosti projektu
- **Proč ignorovat:** 
  - Velmi velká složka (může mít tisíce souborů)
  - Generuje se automaticky z `package.json` pomocí `npm install`
  - Rozdílné na různých operačních systémech
  - Zpomaluje Git operace
- **Poznámka:** Lomítko na konci značí, že jde o složku

#### `*-debug.log*`
- **Technologie:** npm, yarn, pnpm
- **Účel:** Debug logy při chybách instalace balíčků
- **Proč ignorovat:** Obsahují lokální cesty a technické detaily
- **Pattern vysvětlení:** `*` znamená jakýkoliv text

---

### 2. Vite Build Output (Výstup buildu)

```gitignore
# Vite build output
dist/
*.local
```

#### `dist/`
- **Technologie:** Vite (build nástroj)
- **Účel:** Složka s produkčním buildem aplikace
- **Obsahuje:** 
  - Zkompilované a minifikované JS/CSS soubory
  - Optimalizované obrázky
  - Index.html pro produkci
- **Proč ignorovat:** Generuje se z `npm run build`, není zdrojový kód

#### `*.local`
- **Technologie:** Vite (environment variables)
- **Účel:** Lokální environment soubory (`.env.local`, `.env.development.local`)
- **Proč ignorovat:** 
  - Obsahují citlivé údaje (API klíče, hesla)
  - Specifické pro každého vývojáře
  - Vite automaticky načítá tyto soubory
- **Bezpečnost:** ⚠️ Kritické pro bezpečnost!

---

### 3. Environment Variables (Proměnné prostředí)

```gitignore
# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local
```

#### Vite Environment Hierarchy:
1. `.env` - načítá se vždy (může být v Gitu)
2. `.env.local` - načítá se vždy (⚠️ nikdy do Gitu!)
3. `.env.[mode]` - načítá se jen v daném módu
4. `.env.[mode].local` - lokální override pro mód (⚠️ nikdy do Gitu!)

**Proč některé ignorovat:**
- Lokální soubory obsahují citlivé data
- Každý vývojář má jiné nastavení
- Produkční servery mají své vlastní konfigurace

---

### 4. Logs (Logy)

```gitignore
# Logs
logs
*.log
```

#### `logs` a `*.log`
- **Technologie:** Různé (aplikace, buildery, servery)
- **Účel:** Soubory s záznamem běhu aplikace
- **Proč ignorovat:**
  - Obsahují lokální cesty a časové značky
  - Rychle rostou na velikosti
  - Generují se automaticky
- **Příklady:** `error.log`, `access.log`, `debug.log`

---

### 5. Runtime Data (Runtime data)

```gitignore
# Runtime data
pids
*.pid
*.seed
*.pid.lock
```

#### Process ID soubory:
- **Technologie:** Node.js procesy, servery
- **Účel:** Ukládají ID běžících procesů
- **Proč ignorovat:** Specifické pro každé spuštění aplikace
- **Použití:** Umožňují zastavit proces pomocí `kill`

---

### 6. Vite Cache (Vite cache)

```gitignore
# Vite cache
.vite/
```

#### `.vite/`
- **Technologie:** Vite
- **Účel:** Cache složka pro rychlejší buildy
- **Obsahuje:**
  - Pre-bundlované dependencies
  - Transpilované moduly
  - HMR metadata
- **Proč ignorować:** 
  - Regeneruje se automaticky
  - Specifické pro lokální prostředí
  - Může způsobit konflikty mezi vývojáři

---

### 7. Testing Coverage (Test coverage)

```gitignore
# Testing coverage
coverage/
```

#### `coverage/`
- **Technologie:** Jest, Vitest, Istanbul (test coverage nástroje)
- **Účel:** Reporty o pokrytí kódu testy
- **Obsahuje:** HTML reporty, LCOV data
- **Proč ignorovat:** Generuje se z testů, ne zdrojový kód

---

### 8. OS Generated Files (Systémové soubory)

```gitignore
# OS generated files
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db
```

#### macOS soubory:
- **`.DS_Store`** - informace o vzhledu složky ve Finderu
- **`._*`** - metadata soubory pro atributy
- **`.Spotlight-V100`** - Spotlight search cache
- **`.Trashes`** - košové složky

#### Windows soubory:
- **`Thumbs.db`** - cache náhledů obrázků
- **`ehthumbs.db`** - rozšířené náhledy

**Proč ignorovat:** Automaticky vytvářené OS, rozdílné na různých systémech

---

### 9. Editor Directories (Editor složky)

```gitignore
# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.fleet
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?
```

#### IDE a Editor soubory:
- **`.vscode/`** - Visual Studio Code nastavení (kromě `extensions.json`)
- **`.idea/`** - IntelliJ IDEA / WebStorm konfigurace
- **`.fleet/`** - JetBrains Fleet IDE
- **`*.suo, *.sln`** - Visual Studio řešení a projekt soubory
- **`*.sw?`** - Vim swap soubory

**Proč ignorovat:** Každý vývojář používá jiný editor s vlastním nastavením

---

### 10. Development Files (Vývojové soubory)

```gitignore
# Temporary files created during development
test-report.md
/tmp/
```

#### Projekt-specifické soubory:
- **`test-report.md`** - náš dočasný testovací report
- **`/tmp/`** - dočasné soubory (např. `vite.log`)

---

### 11. Optional Patterns (Volitelné vzory)

```gitignore
# Optional: Lock files (uncomment if you want to ignore them)
# package-lock.json

# Less compilation temporary files
*.css.map

# GitHub Pages deployment
.github/workflows/deploy.yml
```

#### Lock soubory:
- **`package-lock.json`** - zaručuje stejné verze závislostí
- **Kdy ignorovat:** V knihovnách, někdy v týmech s různými package managery
- **Kdy NEignorovat:** Ve většině aplikací pro konzistenci

#### Source maps:
- **`*.css.map`** - mapování mezi zkompilovaným a zdrojovým CSS
- **Proč ignorovat:** Generují se z LESS souborů

---

## 🎯 Pattern Syntax (Syntaxe vzorů)

| Vzor | Význam | Příklad |
|------|--------|---------|
| `*` | Jakýkoliv text | `*.log` = všechny .log soubory |
| `?` | Jeden znak | `.DS_Store?` = .DS_Store nebo .DS_Storea |
| `/` | Složka | `dist/` = pouze složka dist |
| `!` | Výjimka | `!.vscode/extensions.json` = nezignoruj tento soubor |
| `**` | Rekurzivně všechny složky | `**/node_modules` = všude |

---

## 💡 Best Practices

### ✅ Doporučené:
1. **Vždy ignoruj `node_modules/`** - základní pravidlo Node.js projektů
2. **Ignoruj build výstupy** (`dist/`, `build/`) - generují se z kódu
3. **Ignoruj `.env.local`** soubory - bezpečnost především
4. **Ignoruj OS soubory** - konzistence napříč týmem
5. **Ignoruj editor konfigurace** - každý má jiné nastavení

### ❌ Nedoporučené:
1. **Ignorovat `package.json`** - obsahuje závislosti projektu
2. **Ignorovat `yarn.lock`/`package-lock.json`** v aplikacích - zaručuje stejné verze
3. **Ignorovat `.env.example`** - dokumentuje potřebné proměnné
4. **Ignorovat zdrojové soubory** (`src/`, `public/`)

---

## 🔧 Užitečné příkazy

```bash
# Ověř co je ignorováno:
git status --ignored

# Zkontroluj konkrétní soubor:
git check-ignore -v path/to/file

# Odstraň již trackované soubory:
git rm --cached filename

# Přidej global .gitignore:
git config --global core.excludesfile ~/.gitignore_global
```

---

## 📚 Další zdroje

- [Git dokumentace - gitignore](https://git-scm.com/docs/gitignore)
- [GitHub gitignore templates](https://github.com/github/gitignore)
- [Vite dokumentace - Environment Variables](https://vite.dev/guide/env-and-mode)
- [Atlassian Git Tutorial - .gitignore](https://www.atlassian.com/git/tutorials/saving-changes/gitignore)