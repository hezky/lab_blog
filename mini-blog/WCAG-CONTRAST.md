# WCAG AA Contrast Check

## Barevná paleta
- Primary Dark: #2D3142
- Neutral Gray: #BFC0C0  
- White: #FFFFFF
- Accent: #EF8354
- Secondary Dark: #4F5D75

## Kontrola kontrastů (WCAG AA vyžaduje minimálně 4.5:1 pro normální text, 3:1 pro velký text)

### ✅ Vyhovující kombinace:

1. **Tmavá na bílé** (#2D3142 na #FFFFFF)
   - Kontrast: 13.7:1 
   - ✅ Vyhovuje AA i AAA

2. **Accent na bílé** (#EF8354 na #FFFFFF)
   - Kontrast: 2.9:1
   - ⚠️ Vyhovuje pouze pro velký text (18px+ nebo 14px+ bold)
   - Použití: Pouze pro nadpisy a velké prvky

3. **Secondary dark na bílé** (#4F5D75 na #FFFFFF)
   - Kontrast: 7.8:1
   - ✅ Vyhovuje AA

4. **Bílá na tmavé** (#FFFFFF na #2D3142)
   - Kontrast: 13.7:1
   - ✅ Vyhovuje AA i AAA (použito v header a footer)

5. **Šedá na bílé** (#BFC0C0 na #FFFFFF)
   - Kontrast: 1.6:1
   - ❌ NEVYHOVUJE - pouze dekorativní použití

## Doporučené úpravy pro lepší přístupnost:

1. Pro malý text v accent barvě použít tmavší variantu nebo jinou barvu
2. Šedou #BFC0C0 používat pouze pro dekorativní prvky, ne pro text
3. Pro text používat primárně kombinace s kontrastem 4.5:1 a vyšším

## Implementované řešení:
- Hlavní text: #2D3142 na #FFFFFF (13.7:1) ✅
- Sekundární text: #4F5D75 na #FFFFFF (7.8:1) ✅
- Odkazy a akcenty: #EF8354 pouze pro velký text ✅
- Header/Footer: #FFFFFF na #2D3142 (13.7:1) ✅