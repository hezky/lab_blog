# LanguageSwitcher Komponent

## Účel
Interaktivní přepínač jazyků s vlajkami pro administrační rozhraní blogu. Umožňuje uživatelům přepínat mezi českou a anglickou lokalizací.

## Funkce
- Zobrazuje aktuální jazyk pomocí vlajky a kódu jazyka
- Přepínání mezi češtinou (CS) a angličtinou (EN)
- Ukládá vybraný jazyk do localStorage
- Responsivní design s úpravami pro mobilní zařízení
- Hover efekty a animace pro lepší UX

## Integrace
Importován a použit v Header komponencie jako součást navigace. Komponent je nezávislý a neovlivňuje formuláře nebo jiné části aplikace.

## Technické detaily
- Používá localStorage pro perzistenci výběru jazyka
- Vysílá vlastní událost 'languageChange' při změně jazyka
- SVG vlajky pro přesné zobrazení
- CSS přizpůsobené pro tmavý motiv admin rozhraní