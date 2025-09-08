// src/i18n/messages/cs.js
// Czech translation messages for react-intl
// Does NOT handle dynamic message loading

export const messages = {
  // Common
  'common.loading': 'Načítání...',
  'common.save': 'Uložit',
  'common.cancel': 'Zrušit',
  'common.delete': 'Smazat',
  'common.edit': 'Upravit',
  'common.close': 'Zavřít',
  'common.yes': 'Ano',
  'common.no': 'Ne',
  'common.search': 'Hledej články...',
  
  // Article List
  'articleList.title': 'Seznam článků',
  'articleList.newArticle': 'Nový článek',
  'articleList.noArticles': 'Žádné články nenalezeny',
  'articleList.loadingArticles': 'Načítám články...',
  'articleList.previous': 'Předchozí',
  'articleList.next': 'Další',
  'articleList.page': 'Stránka',
  'articleList.of': 'z',
  'articleList.newBadge': 'Nové',
  'articleList.intro': 'Procházejte naši sbírku kvalitních článků o webovém vývoji, programování a moderních technologiích. Najdete zde praktické návody, tipy a osvědčené postupy pro vytváření lepších aplikací.',
  
  // Menu
  'menu.title': 'Menu',
  'menu.eyeMode': 'Režim oka',
  'menu.articleList': 'Seznam článků',
  'menu.editor': 'Editor',
  'menu.articleView': 'Zobrazení článku',
  'menu.thoughts': 'Myšlenky',
  'menu.metadata': 'Metadata',
  
  // Markdown Editor
  'editor.title': 'Markdown editor',
  'editor.newArticle': 'Nový článek',
  'editor.editArticle': 'Editace',
  'editor.placeholder': 'Začněte psát markdown...',
  'editor.insertImage': 'Vložit obrázek ze souboru',
  'editor.insertImageUrl': 'Vložit obrázek z URL',
  'editor.saveAsDraft': 'Uložit jako koncept',
  'editor.discardChanges': 'Zahodit změny',
  'editor.import': 'Import',
  'editor.export': 'Export',
  'editor.importFromJson': 'Import z JSON souboru',
  'editor.exportToJson': 'Export do JSON souboru',
  'editor.words': 'slov',
  'editor.characters': 'znaků',
  'editor.unsaved': 'Neuloženo',
  'editor.selectArticle': 'Vyberte článek ze seznamu pro editaci',
  
  // Image handling
  'editor.imageTooBig': 'je příliš velký (max 5MB)',
  'editor.notAnImage': 'není obrázek',
  'editor.imageAlt': 'Obrázek',
  'editor.enterImageUrl': 'Zadejte URL obrázku:',
  'editor.enterImageAlt': 'Zadejte popis obrázku (alt text):',
  
  // Import/Export
  'editor.importSuccess': 'Import úspěšný',
  'editor.importError': 'Chyba při importu souboru',
  'editor.invalidFormat': 'Neplatný formát souboru - chybí markdown obsah',
  'editor.noTitle': 'Bez názvu',
  'editor.unknownId': 'Neznámé',
  'editor.uncategorized': 'Nezařazeno',
  'editor.unknownAuthor': 'Neznámý',
  'editor.noTags': 'Žádné',
  'editor.articleTitle': 'Název článku',
  
  // Export modal
  'editor.exportModal.title': 'Doplnění informací pro export - Krok 1/2',
  'editor.exportModal.titleStep2': 'Překlad článku - Krok 2/2',
  'editor.exportModal.articleId': 'ID článku',
  'editor.exportModal.articleTitle': 'Název článku v češtině',
  'editor.exportModal.articleTitleEn': 'Název článku v angličtině',
  'editor.exportModal.description': 'Popis článku v češtině',
  'editor.exportModal.descriptionEn': 'Popis článku v angličtině',
  'editor.exportModal.markdownEn': 'Překlad článku do angličtiny',
  'editor.exportModal.category': 'Kategorie',
  'editor.exportModal.tags': 'Tagy (oddělené čárkou)',
  'editor.exportModal.author': 'Autor',
  'editor.exportModal.export': 'Exportovat',
  'editor.exportModal.next': 'Další',
  'editor.exportModal.back': 'Zpět',
  'editor.exportModal.cancel': 'Zrušit',
  'editor.exportModal.selectCategory': '-- Vyberte kategorii --',
  'editor.exportModal.validation': 'Pouze písmena, čísla a pomlčky',
  
  // Categories
  'editor.exportModal.categories.framework': 'Framework',
  'editor.exportModal.categories.tutorial': 'Tutoriál',
  'editor.exportModal.categories.concept': 'Koncept',
  'editor.exportModal.categories.tool': 'Nástroj',
  'editor.exportModal.categories.other': 'Ostatní',
  
  // Placeholders
  'editor.exportModal.placeholders.title': 'Např. Úvod do Reactu',
  'editor.exportModal.placeholders.description': 'Krátký popis obsahu článku...',
  'editor.exportModal.placeholders.tags': 'React, JavaScript, Frontend',
  'editor.exportModal.placeholders.author': 'Vaše jméno',
  
  // Article View
  'articleView.title': 'Zobrazení článku',
  'articleView.noArticle': 'Vyberte článek ze seznamu',
  'articleView.imageError': 'Obrázek se nepodařilo načíst',
  
  // Thoughts
  'thoughts.title': 'Myšlenky',
  'thoughts.addThought': 'Přidat myšlenku',
  'thoughts.deleteThought': 'Smazat myšlenku',
  'thoughts.placeholder': 'Napište svou myšlenku...',
  'thoughts.noThoughts': 'Zatím žádné myšlenky pro tento článek',
  'thoughts.selectArticle': 'Vyberte článek pro zobrazení myšlenek',
  'thoughts.tagsSingle': 'tag',
  'thoughts.tagsPlural': 'tagů',
  
  // Priority
  'thoughts.priority.high': 'Vysoká',
  'thoughts.priority.medium': 'Střední',
  'thoughts.priority.low': 'Nízká',
  
  // Time ago
  'thoughts.timeAgo.now': 'právě teď',
  'thoughts.timeAgo.minute': 'před minutou',
  'thoughts.timeAgo.minutes': 'před {count} minutami',
  'thoughts.timeAgo.hour': 'před hodinou',
  'thoughts.timeAgo.hours': 'před {count} hodinami',
  'thoughts.timeAgo.day': 'včera',
  'thoughts.timeAgo.days': 'před {count} dny',
  'thoughts.timeAgo.week': 'před týdnem',
  'thoughts.timeAgo.weeks': 'před {count} týdny',
  'thoughts.timeAgo.month': 'před měsícem',
  'thoughts.timeAgo.months': 'před {count} měsíci',
  
  // Thought Metadata
  'thoughtMetadata.title': 'Metadata myšlenky',
  'thoughtMetadata.priority': 'Priorita',
  'thoughtMetadata.tags': 'Tagy',
  'thoughtMetadata.author': 'Autor',
  'thoughtMetadata.notes': 'Poznámky',
  'thoughtMetadata.created': 'Vytvořeno',
  'thoughtMetadata.addTag': 'Přidat tag',
  'thoughtMetadata.removeTag': 'Odebrat tag',
  'thoughtMetadata.noThought': 'Vyberte myšlenku pro editaci metadat',
  
  // Language
  'language.czech': 'Čeština',
  'language.english': 'Angličtina',
  'language.switchTo': 'Přepnout na {language}',
  
  // Translation fallback
  'common.noTranslation': 'Překlad není dostupný',
}

export default messages