# Plán: Odstranění admin editační části z mini-blog aplikace

## Czech Version

### Analýza

Mini-blog aplikace aktuálně obsahuje admin editační část, která umožňuje vytváření nových článků přímo v mini-blog aplikaci. Tato funkcionalita však duplikuje funkcionalitu admin-blog aplikace a není žádoucí.

**Co je třeba odstranit:**
- `AdminPage` komponenta a celá její složka včetně stylů a dokumentace
- Admin route v App.jsx (`/admin`)
- Import AdminPage v App.jsx
- Secret trigger ve Footer.jsx (tečka za copyrightem, která otevírá admin)
- Admin-related překlady v lokalizačních souborech (`cs.json`, `en.json`)

**Soubory k odstranění:**
- `mini-blog/src/pages/AdminPage/` (celá složka)

**Soubory k úpravě:**
- `mini-blog/src/App.jsx` - odstranit import a route
- `mini-blog/src/components/Footer/Footer.jsx` - odstranit secret trigger
- `mini-blog/src/locales/cs.json` - odstranit admin překlady
- `mini-blog/src/locales/en.json` - odstranit admin překlady

### Checklist

- [x] Odstranit složku `mini-blog/src/pages/AdminPage/` s celým obsahem
- [x] Odstranit import `AdminPage` z `App.jsx`
- [x] Odstranit route `/admin` z `App.jsx`
- [x] Odstranit secret trigger logiku z `Footer.jsx` (secretClicks state a handleSecretClick funkce)
- [x] Odstranit skrytou tečku (secret trigger element) z `Footer.jsx`
- [x] Odstranit admin-related překlady z `cs.json` (řádky 27-59)
- [x] Odstranit admin-related překlady z `en.json` (řádky 27-59)
- [x] Ověřit, že aplikace běží správně bez admin části

### Technické detaily

**1. App.jsx**
- Odstranit: `const AdminPage = lazy(() => import('./pages/AdminPage/AdminPage'));`
- Odstranit: `<Route path="/admin" element={<AdminPage />} />`

**2. Footer.jsx**
- Odstranit state: `const [secretClicks, setSecretClicks] = useState(0);`
- Odstranit hook: `const navigate = useNavigate();` (pokud není použit jinde)
- Odstranit funkci: `handleSecretClick()`
- Odstranit element: span s className "footer__secret-trigger"

**3. Lokalizační soubory**
- Odstranit všechny klíče začínající na `adminPage.` a `adminForm.`

---

## English Version

### Analysis

The mini-blog application currently contains an admin editing section that allows creating new articles directly in the mini-blog app. However, this functionality duplicates the functionality of the admin-blog app and is not desired.

**What needs to be removed:**
- `AdminPage` component and its entire folder including styles and documentation
- Admin route in App.jsx (`/admin`)
- AdminPage import in App.jsx
- Secret trigger in Footer.jsx (dot after copyright that opens admin)
- Admin-related translations in localization files (`cs.json`, `en.json`)

**Files to delete:**
- `mini-blog/src/pages/AdminPage/` (entire folder)

**Files to modify:**
- `mini-blog/src/App.jsx` - remove import and route
- `mini-blog/src/components/Footer/Footer.jsx` - remove secret trigger
- `mini-blog/src/locales/cs.json` - remove admin translations
- `mini-blog/src/locales/en.json` - remove admin translations

### Checklist

- [x] Delete folder `mini-blog/src/pages/AdminPage/` with all content
- [x] Remove `AdminPage` import from `App.jsx`
- [x] Remove `/admin` route from `App.jsx`
- [x] Remove secret trigger logic from `Footer.jsx` (secretClicks state and handleSecretClick function)
- [x] Remove hidden dot (secret trigger element) from `Footer.jsx`
- [x] Remove admin-related translations from `cs.json` (lines 27-59)
- [x] Remove admin-related translations from `en.json` (lines 27-59)
- [x] Verify that application runs correctly without admin section

### Technical Details

**1. App.jsx**
- Remove: `const AdminPage = lazy(() => import('./pages/AdminPage/AdminPage'));`
- Remove: `<Route path="/admin" element={<AdminPage />} />`

**2. Footer.jsx**
- Remove state: `const [secretClicks, setSecretClicks] = useState(0);`
- Remove hook: `const navigate = useNavigate();` (if not used elsewhere)
- Remove function: `handleSecretClick()`
- Remove element: span with className "footer__secret-trigger"

**3. Localization files**
- Remove all keys starting with `adminPage.` and `adminForm.`

---

## Poznámky / Notes

- Admin funkcionalita by měla být dostupná pouze přes samostatnou admin-blog aplikaci
- Mini-blog by měl být pouze read-only aplikace pro zobrazení článků
- Secret trigger ve footeru byl skrytý způsob, jak se dostat na admin stránku
- Po odstranění těchto částí bude aplikace čistší a jednodušší

---

## Review / Shrnutí

### Czech Version

**Co bylo provedeno:**
1. ✅ Odstraněna celá složka `mini-blog/src/pages/AdminPage/` včetně všech souborů (AdminPage.jsx, AdminPage.css, README.cz.md, README.en.md)
2. ✅ Odstraněn import `AdminPage` z `App.jsx` (lazy import)
3. ✅ Odstraněna route `/admin` z `App.jsx`
4. ✅ Odstraněna secret trigger logika z `Footer.jsx`:
   - Odstraněn state `secretClicks`
   - Odstraněn hook `useNavigate`
   - Odstraněna funkce `handleSecretClick`
   - Odstraněn skrytý span element s třídou `footer__secret-trigger`
5. ✅ Odstraněny všechny admin-related překlady z `cs.json` (33 řádků překladů)
6. ✅ Odstraněny všechny admin-related překlady z `en.json` (33 řádků překladů)
7. ✅ Ověřeno, že aplikace běží správně - build proběhl úspěšně bez chyb

**Implementační detaily:**
- Mini-blog je nyní čistě read-only aplikace bez jakékoli admin funkcionality
- Všechny reference na AdminPage byly odstraněny z kódu
- Footer již neobsahuje secret trigger pro otevření admin panelu
- Lokalizační soubory jsou nyní čistší a obsahují pouze překlady pro zobrazení článků
- Build aplikace proběhl úspěšně (2.83s), žádné chyby ani varování

**Výhody řešení:**
- Jasné oddělení odpovědností - mini-blog pouze čte a zobrazuje články
- Admin funkcionalita zůstává v samostatné admin-blog aplikaci
- Jednodušší a čistší kódová základna mini-blogu
- Menší bundle size - bez admin komponent a překladů
- Lepší bezpečnost - žádný způsob, jak se dostat do admin rozhraní z mini-blogu

**Technické změny:**
- **Soubory odstraněny:** 1 složka (AdminPage) s 4 soubory
- **Soubory upraveny:** 4 soubory (App.jsx, Footer.jsx, cs.json, en.json)
- **Řádky kódu odstraněny:** cca 400+ řádků (komponenta + překlady + dokumentace)

---

### English Version

**What was done:**
1. ✅ Deleted entire folder `mini-blog/src/pages/AdminPage/` including all files (AdminPage.jsx, AdminPage.css, README.cz.md, README.en.md)
2. ✅ Removed `AdminPage` import from `App.jsx` (lazy import)
3. ✅ Removed `/admin` route from `App.jsx`
4. ✅ Removed secret trigger logic from `Footer.jsx`:
   - Removed `secretClicks` state
   - Removed `useNavigate` hook
   - Removed `handleSecretClick` function
   - Removed hidden span element with `footer__secret-trigger` class
5. ✅ Removed all admin-related translations from `cs.json` (33 lines of translations)
6. ✅ Removed all admin-related translations from `en.json` (33 lines of translations)
7. ✅ Verified that application runs correctly - build completed successfully without errors

**Implementation details:**
- Mini-blog is now purely read-only application without any admin functionality
- All references to AdminPage have been removed from code
- Footer no longer contains secret trigger for opening admin panel
- Localization files are now cleaner and contain only translations for article display
- Application build completed successfully (2.83s), no errors or warnings

**Solution benefits:**
- Clear separation of concerns - mini-blog only reads and displays articles
- Admin functionality remains in separate admin-blog application
- Simpler and cleaner mini-blog codebase
- Smaller bundle size - without admin components and translations
- Better security - no way to access admin interface from mini-blog

**Technical changes:**
- **Files deleted:** 1 folder (AdminPage) with 4 files
- **Files modified:** 4 files (App.jsx, Footer.jsx, cs.json, en.json)
- **Lines of code removed:** approximately 400+ lines (component + translations + documentation)
