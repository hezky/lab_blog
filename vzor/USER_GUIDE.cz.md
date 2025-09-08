# Uživatelská příručka - Lab Blog

## Obsah


1. [Úvod](#uvod)
2. [První kroky](#prvni-kroky)
3. [Jazyková podpora](#jazykova-podpora)
4. [Rozhraní aplikace](#rozhrani-aplikace)
5. [Čtení článků](#cteni-clanku)
6. [Eye mód - přepínání režimů](#eye-mod---prepinani-rezimu)
7. [Vytváření a editace článků](#vytvareni-a-editace-clanku)
8. [Vícejazyčné články](#vicejazycne-clanky)
9. [Správa myšlenek](#sprava-myslenek)
10. [Vyhledávání a navigace](#vyhledavani-a-navigace)
11. [Import a export článků](#import-a-export-clanku)
12. [Mobilní verze](#mobilni-verze)
13. [Responsivní design pro různé obrazovky](#responsivni-design-pro-ruzne-obrazovky)
14. [Klávesové zkratky](#klavesove-zkratky)
15. [Řešení problémů](#reseni-problemu)

## Úvod

Lab Blog je moderní vícejazyčná aplikace pro čtení a vytváření blogových článků s plnou podporou českého a anglického jazyka. Aplikace nabízí jedinečný "Eye mód", který umožňuje přepínat mezi čistým čtenářským prostředím a plnohodnotným editačním rozhraním s pokročilými funkcemi pro správu vícejazyčného obsahu.

### Hlavní funkce

- 🌍 **Vícejazyčnost** - plná podpora češtiny a angličtiny
- 📖 **Čtení článků** s podporou Markdown formátování v obou jazycích
- ✍️ **Editor s živým náhledem** pro snadné vytváření obsahu
- 👁️ **Eye mód** pro přepínání mezi čtením a editací (výchozí stav: vypnutý)
- 🔄 **Inteligentní překlad** - automatické zobrazení dostupných jazykových verzí
- 💭 **Správa myšlenek** - poznámky a nápady k článkům
- 🔍 **Vyhledávání** v reálném čase s podporou obou jazyků
- 📱 **Responsivní design** pro všechna zařízení
- 💾 **Pokročilý Export/Import** s podporou vícejazyčného obsahu
- 📄 **Stránkování** - přehledná navigace mezi články

## První kroky

### Spuštění aplikace

1. Otevřete aplikaci ve webovém prohlížeči
2. Aplikace automaticky načte seznam článků
3. Detekuje jazyk vašeho prohlížeče (český → čeština, ostatní → angličtina)
4. První článek se zobrazí v pravé části obrazovky
5. Eye mód je ve výchozím stavu vypnutý pro čisté čtenářské prostředí

### Základní orientace

Aplikace má až 5 sloupců (zleva doprava):
1. **Seznam článků** - navigace mezi články s podporou stránkování
2. **Menu** - ovládací centrum s jazykovým přepínačem
3. **Editor** - vytváření a editace článků (skrytý v základním režimu)
4. **Zobrazení článku** - čtení vybraného článku v aktuálním jazyce
5. **Myšlenky a metadata** - poznámky k článkům (skryté v základním režimu)

## Jazyková podpora

Lab Blog plně podporuje dvojjazyčnost s českým a anglickým prostředím.

### Přepínání jazyka

1. **Přepínač vlajek** v dolní části centrálního menu
2. Zobrazuje se vždy aktuální jazyk (🇨🇿 česká vlajka nebo 🇬🇧 anglická)
3. Kliknutím přepnete na druhý jazyk
4. Preference se automaticky ukládá do paměti prohlížeče

### Automatická detekce

- Při první návštěvě detekuje jazyk vašeho prohlížeče
- České nastavení → čeština
- Všechna ostatní nastavení → angličtina
- Při dalších návštěvách obnoví vaši preferenci

### Zobrazování obsahu

**V českém jazyce:**
- Zobrazuje původní české texty článků
- Menu a rozhraní v češtině

**V anglickém jazyce:**
- Zobrazuje anglické překlady článků (pokud existují)
- U nepřeložených článků zobrazí "Translation not available"
- Menu a rozhraní v angličtině

## Rozhraní aplikace

### Seznam článků (levý sloupec)

- **Záhlaví**: Vyhledávací pole a tlačítko pro nový článek (+)
- **Seznam**: Články seřazené od nejnovějšího s jazykovou podporou
- **Stránkování**: Po 20 článcích s inteligentní navigací (1...3 4 5...10)
- **Počítadlo**: Zobrazuje počet nalezených článků
- **Vizuální indikátory**: 
  - 🆕 Nové články (do 3 dnů)
  - 📄 Standardní články
  - 🌍 Vícejazyčné články s dostupnými překlady

### Centrální menu

Menu obsahuje ovládací prvky aplikace:
- **👁️ Eye tlačítko**: Přepíná mezi čtenářským a editačním režimem
- **Ikony sloupců**: Zobrazují/skrývají jednotlivé části aplikace
  - 📋 Seznam článků
  - ✏️ Editor (pouze v Eye módu)
  - 📖 Zobrazení článku
  - 💭 Myšlenky (pouze v Eye módu)
  - 🏷️ Metadata (pouze v Eye módu)
- **🌍 Jazykový přepínač**: Vlajka aktuálního jazyka v dolní části

## Čtení článků

### Výběr článku

1. Klikněte na článek v seznamu vlevo
2. Článek se zobrazí v aktuálním jazyce v pravé části
3. Pokud překlad neexistuje, zobrazí se upozornění
4. Můžete scrollovat pro čtení delšího obsahu

### Vícejazyčný obsah

- **České články**: Zobrazují originální obsah
- **Anglické články**: Zobrazují překlad (pokud existuje)
- **Nepřeložené články**: Zobrazí "Překlad není dostupný"
- **Automatické přepínání**: Při změně jazyka se obsah automaticky aktualizuje

### Formátování článků

Články podporují plné Markdown formátování v obou jazycích:
- **Nadpisy** různých úrovní
- **Tučný** a *kurzíva* text
- Seznamy (odrážkové a číslované)
- `Kód` a bloky kódu
- Obrázky a odkazy
- Tabulky
- Citace

## Eye mód - přepínání režimů

Eye mód je klíčová funkce aplikace pro přepínání mezi čtením a editací.

### Čtenářský režim (👁️ vypnuté - výchozí stav)

- **Minimalistické rozhraní** pouze se seznamem a článkem
- **Ideální pro soustředěné čtení**
- Skryté editační nástroje
- **Automaticky se ukládá**: Vaše preference se pamatuje

### Editační režim (👁️ zapnuté)

- **Plný přístep** ke všem funkcím
- Zobrazí se editor, správa myšlenek a metadata
- Možnost vytváření a editace obsahu
- Podpora vícejazyčného editování

### Přepnutí režimu

1. Klikněte na ikonu oka v centrálním menu
2. Rozhraní se automaticky přizpůsobí
3. **Stav se automaticky ukládá** do paměti prohlížeče
4. Při příští návštěvě se obnoví vaše preference

## Vytváření a editace článků

### Vytvoření nového článku

1. Aktivujte Eye mód (zapněte oko)
2. Klikněte na tlačítko **+** v seznamu článků
3. Vyplňte základní informace v editoru
4. Začněte psát obsah v editoru

### Editor funkcí

#### Základní editace
- **Živý náhled**: Změny se okamžitě zobrazují vpravo
- **Počítadlo slov**: Sleduje délku článku
- **Indikátor změn**: Upozorní na neuložené změny
- **Vícejazyčná podpora**: Editor podporuje různé znakové sady

#### Vkládání obrázků

**Metoda 1: Z URL**
1. Klikněte na tlačítko "Obrázek z URL"
2. Vložte adresu obrázku
3. Přidejte popis (alt text)
4. Obrázek se vloží do textu

**Metoda 2: Z počítače**
1. Klikněte na "Nahrát obrázek"
2. Vyberte soubor z počítače
3. Nebo přetáhněte obrázek přímo do editoru

### Ukládání článku

1. Klikněte na tlačítko **"Uložit jako koncept"**
2. Článek se uloží do lokálního úložiště prohlížeče
3. Pro trvalé uložení použijte **Export**

## Vícejazyčné články

Lab Blog podporuje kompletní vytváření vícejazyčných článků.

### Struktura vícejazyčných článků

Každý článek může mít:
- **title**: Český název
- **title.en**: Anglický název
- **description**: Český popis
- **description.en**: Anglický popis
- **markdown**: Český obsah
- **markdown.en**: Anglický obsah

### Zobrazování podle jazyka

- **V češtině**: Zobrazují se původní atributy (`title`, `description`, `markdown`)
- **V angličtině**: Zobrazují se anglické verze (`title.en`, `description.en`, `markdown.en`)
- **Fallback**: Pokud anglická verze neexistuje, zobrazí se "Překlad není dostupný"

### Indikátory překladu

V seznamu článků můžete rozpoznat:
- **Články s překladem**: Zobrazují správný obsah v obou jazycích
- **Články bez překladu**: Zobrazují upozornění v sekundárním jazyce
- **Původní české články**: Vždy dostupné v češtině

## Správa myšlenek

### Co jsou myšlenky?

Myšlenky jsou poznámky a nápady vázané ke konkrétním článkům. Slouží pro:
- Zaznamenání nápadů při čtení
- Plánování úprav článků
- Sledování úkolů souvisejících s obsahem
- **Vícejazyčné poznámky**: Fungují ve všech jazycích

### Přidání myšlenky

1. Aktivujte Eye mód
2. Vyberte článek
3. V panelu myšlenek napište text
4. Stiskněte Enter nebo klikněte na "Přidat"

### Správa myšlenek

- **Priority**: Vysoká 🔴, Střední 🟡, Nízká 🟢
- **Editace**: Klikněte na myšlenku pro úpravu
- **Smazání**: Použijte křížek u myšlenky
- **Metadata**: Klikněte pro detailní nastavení
- **Jazyková nezávislost**: Myšlenky se zobrazují ve všech jazycích

### Editor metadata

Pro každou myšlenku můžete nastavit:
- **Prioritu**: Radio tlačítka pro výběr
- **Tagy**: Flexibilní systém značek
- **Autora**: Kdo myšlenku vytvořil
- **Poznámky**: Rozšířené informace

## Vyhledávání a navigace

### Vyhledávání článků

1. Použijte vyhledávací pole v seznamu článků
2. Začněte psát - výsledky se zobrazí okamžitě
3. **Vícejazyčné vyhledávání**: Prohledává názvy a popisy v aktuálním jazyce
4. Při přepnutí jazyka se výsledky automaticky aktualizují

### Inteligentní stránkování

- **20 článků na stránku** pro optimální výkon
- **Chytré číslovění**: Zobrazuje 1...3 4 5...10 místo všech čísel
- **Navigační tlačítka**: Předchozí/Další s chevron ikonami
- **Počítadlo výsledků**: Zobrazuje "Stránka X z Y" a celkový počet
- **Automatický reset**: Při vyhledávání se vrátí na první stránku

### Řazení

Články jsou automaticky řazeny podle data vytvoření (nejnovější první) ve všech jazycích.

## Import a export článků

### Pokročilý export článku (2 kroky)

Lab Blog nabízí pokročilý dvoustupňový export pro vícejazyčné články:

#### Krok 1/2: Základní informace
1. Otevřete článek v editoru
2. Klikněte na **"Exportovat"**
3. Vyplňte formulář s informacemi:
   - **ID článku**: Unikátní identifikátor
   - **Název článku v češtině**: Původní český název
   - **Název článku v angličtině**: Anglický překlad názvu
   - **Popis článku v češtině**: Původní český popis
   - **Popis článku v angličtině**: Anglický překlad popisu
   - **Kategorie**: Zařazení článku
   - **Tagy**: Klíčová slova
   - **Autor**: Tvůrce obsahu
4. Klikněte **"Další"**

#### Krok 2/2: Anglický překlad
1. **Překlad článku do angličtiny**: Velké textové pole pro markdown obsah
2. Můžete se vrátit **"Zpět"** pro úpravy z kroku 1
3. Klikněte **"Exportovat"** pro finální stažení

### Import článku

1. V editoru klikněte na **"Importovat"**
2. Vyberte JSON soubor s článkem
3. **Podporuje vícejazyčné články** s `.en` atributy
4. Obsah se načte do editoru
5. Zkontrolujte a případně upravte
6. Uložte článek

### Formát exportu

Exportované soubory obsahují:
```json
{
  "id": "article-id",
  "title": "Český název",
  "title.en": "English Title",
  "description": "Český popis",
  "description.en": "English description",
  "markdown": "Český obsah...",
  "markdown.en": "English content...",
  "date": "2025-07-22",
  "tags": ["tag1", "tag2"],
  "category": "framework",
  "metadata": {
    "author": "Autor",
    "readingTime": "5 min"
  }
}
```

## Mobilní verze

### Responsivní chování

Na mobilních zařízeních:
- Zobrazuje se vždy pouze jeden sloupec
- Menu se překrývá přes obsah
- **Jazykový přepínač** zůstává dostupný
- Dotykově optimalizované ovládání

### Přepínání sloupců

1. Otevřete centrální menu
2. Klikněte na ikonu požadovaného sloupce
3. Předchozí sloupec se automaticky skryje
4. **Jazykové přepínání** funguje stejně jako na desktopu

### Tipy pro mobil

- Používejte landscape režim pro lepší editaci
- **Jazykový přepínač** je vždy dostupný v menu
- Využívejte gesta pro scrollování
- Eye mód funguje stejně jako na desktopu

## Responsivní design pro různé obrazovky

Lab Blog se automaticky přizpůsobuje různým velikostem obrazovek pro optimální zážitek z čtení a práce s obsahem.

### Obrazovky menší než 1500px

- **Automatické skrytí obrázků v náhledech článků**
- Články v seznamu zobrazují pouze text (název, popis, datum, tagy)
- Úspora místa pro lepší čitelnost na menších monitorech
- Zachována plná funkcionalita vyhledávání a navigace

### Obrazovky menší než 1300px

Při šířce obrazovky pod 1300px se aktivuje **speciální kompaktní režim**:

#### Automatické změny
- **Eye mód se automaticky vypne** pro čistší rozhraní
- **Centrální menu zmizí** - není třeba přepínat sloupce
- **Skryje se tlačítko pro nový článek (+)** - fokus na čtení

#### Vysouvací panel se seznamem článků
- **Seznam článků se přesune do vysouvacího panelu zleva**
- **Záložka menu** (☰) se objeví vlevo nahoře:
  - Přiléhá k levému okraji obrazovky
  - Zaoblená pouze z pravé strany
  - Tmavě šedá barva pro nenápadnost
- **Kliknutím na záložku** otevřete seznam článků
- **Po výběru článku** se panel automaticky zavře

#### Jazykové přepínání v kompaktním režimu
- **Vlajka pro změnu jazyka** se zobrazuje v panelu se seznamem článků
- Umístěna vpravo nahoře nad titulkem "Seznam článků"
- Stejná funkcionalita jako v plném režimu

#### Výhody kompaktního režimu
- **Maximální prostor pro čtení** - článek zabírá celou obrazovku
- **Rychlý přístup k seznamu** - jedním kliknutím
- **Zachovaná vícejazyčnost** - snadné přepínání mezi češtinou a angličtinou
- **Ideální pro tablety a malé notebooky**

## Klávesové zkratky

### V editoru

- **Ctrl/Cmd + S**: Uložit jako koncept
- **Ctrl/Cmd + Enter**: Rychlé uložení
- **Tab**: Odsazení textu
- **Shift + Tab**: Zrušení odsazení

### Při správě myšlenek

- **Enter**: Přidat novou myšlenku
- **Esc**: Zrušit editaci

### Jazykové zkratky

- **Alt + L**: Rychlé přepnutí jazyka (pokud je podporováno prohlížečem)

## Řešení problémů

### Článek se nenačítá

1. Zkontrolujte internetové připojení
2. Obnovte stránku (F5)
3. **Zkuste přepnout jazyk** - možná je problém jen s jednou jazykovou verzí
4. Vyčistěte cache prohlížeče
5. Zkuste jiný prohlížeč

### Problémy s jazykem

**Článek nezobrazuje překlad:**
- Zkontrolujte, zda článek má anglickou verzi
- Hledejte zprávu "Translation not available"
- Přepněte zpět na češtinu pro zobrazení originálu

**Rozhraní v nesprávném jazyce:**
- Klikněte na vlajku v centrálním menu
- Zkontrolujte nastavení prohlížeče
- Vyčistěte localStorage (`lab-blog-language`)

### Ztracené změny

- Editor automaticky ukládá koncepty
- Zkontrolujte lokální úložiště prohlížeče
- Použijte pravidelný export pro zálohu
- **Vícejazyčné články**: Zkontrolujte oba jazyky

### Problémy s exportem

**Dvoustupňový export nefunguje:**
1. Zkontrolujte vyplnění povinných polí v kroku 1
2. JavaScript musí být povolen
3. Zkuste obnovit stránku

**Chybí anglické atributy v exportu:**
- Anglické pole se exportují jen pokud jsou vyplněné
- Prázdná pole se nezahrnou do JSON

### Problémy s obrázky

- Ověřte, že URL obrázku je dostupná
- Zkontrolujte formát (podporováno: JPG, PNG, GIF, WebP)
- Pro lokální obrázky ověřte velikost (max 5MB)

### Editor nefunguje správně

1. Zkontrolujte, že máte zapnutý Eye mód
2. Ověřte, že JavaScript je povolen
3. Aktualizujte prohlížeč na nejnovější verzi
4. **Zkuste přepnout jazyk** - někdy pomáhá refresh kontextu

### Stránkování nefunguje

- Aktualizujte stránku
- Vymažte vyhledávací dotaz
- Zkontrolujte internetové připojení

### Kontakt na podporu

Pokud problém přetrvává:
- Zaznamenejte chybovou hlášku
- **Uveďte v jakém jazyce k problému došlo**
- Popište kroky vedoucí k problému
- **Zkuste reprodukovat problém v obou jazycích**
- Kontaktujte technickou podporu

---

## Závěr

Lab Blog je navržen pro jednoduché a příjemné psaní a čtení vícejazyčných článků. Plná podpora češtiny a angličtiny umožňuje vytváření globálně dostupného obsahu. Experimentujte s různými funkcemi, včetně pokročilého exportu a jazykového přepínání, a najděte si svůj ideální způsob práce. 

Přejeme vám příjemné psaní v obou jazycích! 🌍✍️
