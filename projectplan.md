# 📋 Project Plan: Responzivní Mini-blog

## 🎯 Cíl projektu / Project Goal

### CZ
Vytvořit responzivní mini-blog s dvěma stránkami, který načítá články z lokálního adresáře. Web bude fungovat na mobilních telefonech i monitorech, použije BEM metodiku pro CSS a bude mít minimalistický design podle dodané barevné palety.

### EN
Create a responsive mini-blog with two pages that loads articles from a local directory. The website will work on mobile phones and monitors, use BEM methodology for CSS and have a minimalist design according to the provided color palette.

---

## 📝 Checklist

### Fáze 1: Příprava projektu / Phase 1: Project Setup
- [x] Vytvořit nový React projekt s JavaScriptem
- [x] Nastavit React Router pro navigaci
- [x] Instalovat potřebné závislosti (remark, rehype, axios)
- [x] Vytvořit základní strukturu složek

### Fáze 2: Design systém / Phase 2: Design System  
- [x] Implementovat barevnou paletu (#2D3142, #BFC0C0, #FFFFFF, #EF8354, #4F5D75)
- [x] Vytvořit globální CSS s BEM metodikou
- [x] Nastavit responzivní breakpointy
- [x] Vytvořit CSS proměnné pro barvy a typografii

### Fáze 3: Komponenty / Phase 3: Components
- [x] Vytvořit Header komponentu s názvem webu
- [x] Vytvořit ArticleList komponentu pro seznam článků
- [x] Vytvořit ArticleCard komponentu (titulek, datum, perex) s BEM
- [x] Vytvořit ArticleView komponentu pro detail článku
- [x] Vytvořit Footer komponentu
- [x] Vytvořit LoadingState komponentu (skeleton)
- [x] Vytvořit ErrorState komponentu
- [x] Vytvořit EmptyState komponentu

### Fáze 4: Integrace dat / Phase 4: Data Integration
- [x] Vytvořit službu pro načítání článků z lokálních souborů
- [x] Implementovat načítání z JSON formátu
- [x] Vytvořit funkci pro zpracování Markdown obsahu
- [x] Implementovat sanitizaci HTML

### Fáze 5: Routing a stránky / Phase 5: Routing and Pages
- [x] Vytvořit HomePage s úvodní stránkou
- [x] Vytvořit ArticlePage pro detail článku
- [x] Nastavit React Router (/ a /post/:slug)
- [x] Implementovat navigaci mezi stránkami

### Fáze 6: SVG a vizuální prvky / Phase 6: SVG and Visual Elements
- [x] Vytvořit dekorativní SVG obrázek pro úvodní stránku
- [x] Stylovat SVG podle barevné palety
- [x] Zajistit responzivitu SVG

### Fáze 7: Responzivita / Phase 7: Responsiveness
- [x] Otestovat a upravit layout pro mobil (1 sloupec)
- [x] Otestovat a upravit layout pro desktop (2-3 sloupce)
- [x] Ověřit čitelnost a kontrast (WCAG AA)

### Fáze 8: SEO a přístupnost / Phase 8: SEO and Accessibility
- [x] Přidat meta tagy (title, description)
- [x] Implementovat Open Graph tagy
- [x] Přidat semantické HTML značky
- [x] Nastavit lang="cs"
- [x] Přidat alt texty pro obrázky

### Fáze 9: Testování a optimalizace / Phase 9: Testing and Optimization
- [x] Otestovat načítání článků z lokálních souborů
- [x] Ověřit všechny stavy (loading, error, empty)
- [x] Otestovat responzivitu na různých zařízeních
- [x] Optimalizovat výkon

### Fáze 10: Dokumentace / Phase 10: Documentation
- [x] Vytvořit README.cz.md a README.en.md pro každou komponentu
- [x] Napsat ARTICLE.cz.md a ARTICLE.en.md s detailním popisem

---

## 🏗️ Technické detaily / Technical Details

### Struktura projektu / Project Structure
```
src/
├── components/
│   ├── Header/
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   └── README.cz.md
│   ├── ArticleList/
│   ├── ArticleCard/
│   ├── ArticleView/
│   └── Footer/
├── pages/
│   ├── HomePage/
│   └── ArticlePage/
├── services/
│   └── github.js
├── styles/
│   └── global.css
└── App.jsx
```

### BEM Metodika / BEM Methodology
- Každá komponenta má vlastní CSS soubor
- Názvosloví: `.block`, `.block__element`, `.block--modifier`
- Příklad: `.article-card`, `.article-card__title`, `.article-card--featured`

### Lokální data / Local Data
- Umístění: `public/data/`
- Formát souborů: JSON s Markdown obsahem
- Zpracování: remark + rehype s sanitizací

---

## 📊 Aktuální stav / Current Status

**Zahájení:** 7.9.2025
**Dokončeno:** 7.9.2025
**Stav:** ✅ Hotovo

---

## 📝 Poznámky / Notes

- Vzory jsou k dispozici v `minimalist-blog.zip` a složce `vzor`
- Barevná paleta je definována v `aaa.png`
- Důraz na jednoduchost a čitelnost kódu
- CSS psané metodikou BEM pro lepší údržbu

---

## 📋 Review / Přehled dokončení

### CZ
Projekt byl úspěšně dokončen podle plánu. Všechny komponenty mají kompletní dokumentaci v češtině i angličtině, včetně podrobného článku o architektuře a implementaci. Mini-blog je plně funkční, responzivní a obsahuje pokročilé funkce jako vícejazyčnost, přepínání témat, animované SVG grafiky a skryté admin rozhraní. Kód dodržuje moderní standardy a best practices.

### EN  
The project was successfully completed according to plan. All components have complete documentation in both Czech and English, including a detailed article about architecture and implementation. The mini-blog is fully functional, responsive and includes advanced features like multilingual support, theme switching, animated SVG graphics and hidden admin interface. The code follows modern standards and best practices.