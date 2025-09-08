# Project Plan - Technical Blog SPA

## 📋 Checklist

- [x] Initialize React project structure with necessary dependencies
- [x] Create base layout with 5-column system
- [x] Implement responsive column behavior (60px closed, dynamic open)
- [x] Create column components (ArticleList, MarkdownEditor, ArticleView, Thoughts, ThoughtMetadata)
- [x] Set up LESS variables for dark mode color scheme
- [x] Implement GitHub data fetching for articles
- [x] Add markdown rendering for article view
- [x] Implement column toggle functionality
- [x] Add mobile responsive behavior
- [x] Create production build configuration for GitHub Pages

## 📌 Current Focus
Project completed - all features implemented.

---

# Plán projektu - Technický blog SPA

## 📋 Kontrolní seznam

- [x] Inicializace React projektu s potřebnými závislostmi
- [x] Vytvoření základního layoutu s 5-sloupcovým systémem
- [x] Implementace responzivního chování sloupců (60px zavřené, dynamické otevřené)
- [x] Vytvoření komponent sloupců (ArticleList, MarkdownEditor, ArticleView, Thoughts, ThoughtMetadata)
- [x] Nastavení LESS proměnných pro tmavé barevné schéma
- [x] Implementace načítání dat z GitHubu pro články
- [x] Přidání markdown renderingu pro zobrazení článku
- [x] Implementace funkce přepínání sloupců
- [x] Přidání mobilního responzivního chování
- [x] Vytvoření produkční konfigurace pro GitHub Pages

## 📌 Aktuální zaměření
Projekt dokončen - všechny funkce implementovány.

## 📝 Review

### Co bylo implementováno:
1. **React SPA struktura** - Vite, React 18, LESS preprocessor
2. **5-sloupcový layout** - Plně funkční responzivní rozhraní
3. **Dynamické sloupce** - 60px zavřené, min 240px/max 1000px otevřené
4. **Komponenty**:
   - ArticleList - seznam článků s vyhledáváním
   - MarkdownEditor - editor s počítáním slov a ukládáním konceptů
   - ArticleView - markdown rendering s menu pro ovládání sloupců
   - Thoughts - správa myšlenek k článkům
   - ThoughtMetadata - metadata editor s tagy a prioritami
5. **Dark mode** - kompletní barevné schéma pomocí LESS proměnných
6. **GitHub integrace** - načítání článků z GitHub repository
7. **Mobilní podpora** - burger menu a overlay pro sloupce
8. **GitHub Pages** - konfigurace pro deployment

### Klíčové vlastnosti:
- Fallback mechanismus pro data (GitHub → lokální → demo)
- LocalStorage pro koncepty článků
- Responzivní chování s automatickým zavíráním sloupců
- Markdown podpora s GFM (GitHub Flavored Markdown)
- Prioritizace sloupce 3 (článek) - vždy viditelný

### Použití:
1. `npm install` - instalace závislostí
2. `npm run dev` - lokální vývoj
3. `npm run build` - produkční build
4. `npm run deploy` - nasazení na GitHub Pages