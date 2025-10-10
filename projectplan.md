# Plán: Implementace systému kategorií s barevným označením

## Czech Version

### Analýza

Aktuálně admin-blog používá volné textové pole pro kategorie, které se překládají zvlášť pro češtinu i angličtinu. Požadovaná změna:

- **Jednotný číselník kategorií**: Zkratky kategorií budou společné pro CZ/EN, překládat se budou pouze labely
- **Barevné schéma**: Každá kategorie má svou barvu pozadí, barvu textu a border
- **Zobrazení**: V patičce článku (ArticleView) se zobrazí barevné kolečko se zkratkou kategorie
- **Kompatibilita**: Barevné schéma musí fungovat ve všech barevných motivech (light/dark)

**Prozatímní číselník kategorií:**
| Kategorie | Zkratka | Barva pozadí | Barva textu | Styl |
|-----------|---------|--------------|-------------|------|
| Budhismus | BU | #FDDC9B | #9C4A07 | pastelová, klidná |
| Informační technologie | IT | #B3E5FC | #01579B | moderní, svěží |

### Checklist

- [x] Vytvořit číselník kategorií `categories.json` se zkratkami, labely (CZ/EN) a barevným schématem
- [x] Upravit `EditForm.jsx` - nahradit textové pole dropdownem s výběrem kategorií
- [x] Přidat zobrazení kategorie v `ArticleView.jsx` - barevné kolečko se zkratkou v patičce článku
- [x] Vytvořit CSS styly pro barevné kolečko s borderem, které bude fungovat ve všech barevných motivech
- [ ] Otestovat funkčnost ve světlém i tmavém režimu
- [ ] Otestovat vytvoření nového článku s kategorií
- [ ] Otestovat editaci existujícího článku a změnu kategorie

### Technické detaily

**Soubory k vytvoření:**
- `admin-blog/data/categories.json` - číselník kategorií
- `mini-blog/public/data/categories.json` - kopie číselníku pro frontend

**Soubory k úpravě:**
- `admin-blog/frontend/src/components/EditForm/EditForm.jsx` - dropdown místo textového pole
- `mini-blog/src/components/ArticleView/ArticleView.jsx` - zobrazení kategorie
- `mini-blog/src/components/ArticleView/ArticleView.css` - styly pro barevné kolečko

**Struktura kategorie v JSON:**
```json
{
  "code": "BU",
  "label": {
    "cs": "Budhismus",
    "en": "Buddhism"
  },
  "colors": {
    "background": "#FDDC9B",
    "text": "#9C4A07",
    "border": "#9C4A07"
  }
}
```

---

## English Version

### Analysis

Currently admin-blog uses a free text field for categories, which are translated separately for Czech and English. Required changes:

- **Unified category registry**: Category codes will be shared for CZ/EN, only labels will be translated
- **Color scheme**: Each category has its background color, text color, and border
- **Display**: In the article footer (ArticleView), a colored circle with category code will be displayed
- **Compatibility**: Color scheme must work in all color themes (light/dark)

**Initial category registry:**
| Category | Code | Background Color | Text Color | Style |
|----------|------|------------------|------------|-------|
| Buddhism | BU | #FDDC9B | #9C4A07 | pastel, calm |
| Information Technology | IT | #B3E5FC | #01579B | modern, fresh |

### Checklist

- [ ] Create category registry `categories.json` with codes, labels (CZ/EN), and color scheme
- [ ] Update `EditForm.jsx` - replace text field with category dropdown
- [ ] Add category display in `ArticleView.jsx` - colored circle with code in article footer
- [ ] Create CSS styles for colored circle with border that works in all color themes
- [ ] Test functionality in light and dark mode
- [ ] Test creating new article with category
- [ ] Test editing existing article and changing category

### Technical Details

**Files to create:**
- `admin-blog/data/categories.json` - category registry
- `mini-blog/public/data/categories.json` - frontend copy of registry

**Files to modify:**
- `admin-blog/frontend/src/components/EditForm/EditForm.jsx` - dropdown instead of text field
- `mini-blog/src/components/ArticleView/ArticleView.jsx` - category display
- `mini-blog/src/components/ArticleView/ArticleView.css` - colored circle styles

**Category structure in JSON:**
```json
{
  "code": "BU",
  "label": {
    "cs": "Budhismus",
    "en": "Buddhism"
  },
  "colors": {
    "background": "#FDDC9B",
    "text": "#9C4A07",
    "border": "#9C4A07"
  }
}
```

---

## Poznámky / Notes

- Kategorie se ukládá jako zkratka (např. "BU", "IT")
- Frontend načte číselník kategorií a podle zkratky zobrazí barevné kolečko
- Border kolečka bude mít stejnou barvu jako text pro jednotný vzhled
- Stávající články s volným textem v kategorii budou stále funkční, ale nebudou mít barevné označení
- Barevné schéma je navrženo tak, aby bylo čitelné na světlém i tmavém pozadí

---

## Změny v souborech / File Changes

### Vytvořené soubory / Created files:
1. `admin-blog/data/categories.json` - číselník kategorií s 2 kategoriemi (BU, IT)
2. `mini-blog/public/data/categories.json` - kopie číselníku pro frontend

### Upravené soubory / Modified files:

#### `admin-blog/frontend/src/components/EditForm/EditForm.jsx`
- Přidán import `useIntl` z react-intl
- Přidán state `categories` pro načtení číselníku
- Přidán useEffect pro načtení categories.json
- Odstraněno pole `category_en` z formData (kategorie jsou nyní jednotné)
- České pole "Kategorie" změněno z textového inputu na select s výběrem z categories
- Odstraněno anglické pole "Category" (již nepotřebné)

#### `mini-blog/src/components/ArticleView/ArticleView.jsx`
- Přidán state `categories` pro načtení číselníku
- Přidán useEffect pro načtení categories.json
- Přidána funkce `getCategoryByCode()` pro nalezení kategorie podle kódu
- Přidána footer sekce s barevným kolečkem kategorie
- Kolečko používá inline styly pro backgroundColor, color a borderColor z číselníku
- Přidán title tooltip s názvem kategorie v příslušném jazyce

#### `mini-blog/src/components/ArticleView/ArticleView.css`
- Přidány styly `.article-view__footer` - patička s pravým zarovnáním
- Přidány styly `.article-view__category-badge` - kruhové kolečko 48x48px s borderem
- Přidán hover efekt - zvětšení a zvýraznění stínu
- Přidány theme-specific styly pro dark a gradient módy (upravené stíny)

---

## Review / Shrnutí

### Czech Version

**Co bylo provedeno:**
1. ✅ Vytvořen číselník kategorií `categories.json` s 2 kategoriemi (BU, IT)
2. ✅ Upravena komponenta `EditForm.jsx` - dropdown místo textového pole pro výběr kategorie
3. ✅ Odstraněno samostatné pole `category_en` - kategorie jsou nyní jednotné (pouze kód)
4. ✅ Přidáno zobrazení kategorie v `ArticleView.jsx` - barevné kolečko v patičce článku
5. ✅ Vytvořeny CSS styly pro barevné kolečko s borderem, hover efektem a theme-specific úpravami

**Implementační detaily:**
- Kategorie se ukládá jako zkratka (např. "BU", "IT")
- Label kategorie se zobrazuje podle aktuálního jazyka (cs/en)
- Barevné schéma je inline (z JSON), takže je flexibilní a snadno rozšiřitelné
- Kolečko má tooltip s plným názvem kategorie
- Stíny kolečka jsou upraveny pro dark a gradient módy
- Hover efekt - zvětšení o 10% a zvýraznění stínu

**Výhody řešení:**
- Jednotný systém kategorií bez duplicity (category_en již neexistuje)
- Snadné přidání nových kategorií - stačí upravit JSON
- Barevné schéma je definováno v datech, ne v CSS
- Plně responzivní a přístupné (tooltip, hover efekty)
- Kompatibilní se všemi barevnými módy

**Další kroky:**
- Testování ve světlém a tmavém režimu
- Testování vytvoření a editace článku s kategorií
- Případné rozšíření číselníku o další kategorie

---

### English Version

**What was done:**
1. ✅ Created category registry `categories.json` with 2 categories (BU, IT)
2. ✅ Updated `EditForm.jsx` component - dropdown instead of text field for category selection
3. ✅ Removed separate `category_en` field - categories are now unified (code only)
4. ✅ Added category display in `ArticleView.jsx` - colored circle in article footer
5. ✅ Created CSS styles for colored circle with border, hover effect, and theme-specific adjustments

**Implementation details:**
- Category is stored as code (e.g., "BU", "IT")
- Category label displays according to current language (cs/en)
- Color scheme is inline (from JSON), making it flexible and easily extensible
- Circle has tooltip with full category name
- Shadows are adjusted for dark and gradient modes
- Hover effect - 10% scale up and enhanced shadow

**Solution benefits:**
- Unified category system without duplication (category_en no longer exists)
- Easy to add new categories - just update JSON
- Color scheme defined in data, not CSS
- Fully responsive and accessible (tooltip, hover effects)
- Compatible with all color modes

**Next steps:**
- Testing in light and dark mode
- Testing article creation and editing with categories
- Potential expansion of registry with additional categories
