// src/locales/translations.js
// Translation strings for Czech and English languages
// Does NOT handle dynamic content translation

export const translations = {
  cs: {
    // Common
    loading: 'Načítání...',
    save: 'Uložit',
    cancel: 'Zrušit',
    delete: 'Smazat',
    edit: 'Upravit',
    close: 'Zavřít',
    yes: 'Ano',
    no: 'Ne',
    search: 'Hledej články...',
    
    // Article List
    articleList: {
      title: 'Seznam článků',
      newArticle: 'Nový článek',
      noArticles: 'Žádné články nenalezeny',
      loadingArticles: 'Načítám články...',
      previous: 'Předchozí',
      next: 'Další',
      page: 'Stránka',
      of: 'z',
      newBadge: 'Nové'
    },
    
    // Menu
    menu: {
      title: 'Menu',
      eyeMode: 'Režim oka',
      articleList: 'Seznam článků',
      editor: 'Editor',
      articleView: 'Zobrazení článku',
      thoughts: 'Myšlenky',
      metadata: 'Metadata'
    },
    
    // Markdown Editor
    editor: {
      title: 'Markdown editor',
      newArticle: 'Nový článek',
      editArticle: 'Editace',
      placeholder: 'Začněte psát markdown...',
      insertImage: 'Vložit obrázek ze souboru',
      insertImageUrl: 'Vložit obrázek z URL',
      saveAsDraft: 'Uložit jako koncept',
      discardChanges: 'Zahodit změny',
      import: 'Import',
      export: 'Export',
      importFromJson: 'Import z JSON souboru',
      exportToJson: 'Export do JSON souboru',
      words: 'slov',
      characters: 'znaků',
      unsaved: 'Neuloženo',
      selectArticle: 'Vyberte článek ze seznamu pro editaci',
      
      // Image handling
      imageTooBig: 'je příliš velký (max 5MB)',
      notAnImage: 'není obrázek',
      imageAlt: 'Obrázek',
      enterImageUrl: 'Zadejte URL obrázku:',
      enterImageAlt: 'Zadejte popis obrázku (alt text):',
      
      // Import/Export
      importSuccess: 'Import úspěšný',
      importError: 'Chyba při importu souboru',
      invalidFormat: 'Neplatný formát souboru - chybí markdown obsah',
      noTitle: 'Bez názvu',
      unknownId: 'Neznámé',
      uncategorized: 'Nezařazeno',
      unknownAuthor: 'Neznámý',
      noTags: 'Žádné',
      
      // Export modal
      exportModal: {
        title: 'Doplnění informací pro export',
        articleId: 'ID článku',
        articleTitle: 'Název článku',
        description: 'Popis článku',
        category: 'Kategorie',
        tags: 'Tagy (oddělené čárkou)',
        author: 'Autor',
        export: 'Exportovat',
        cancel: 'Zrušit',
        selectCategory: '-- Vyberte kategorii --',
        categories: {
          framework: 'Framework',
          tutorial: 'Tutoriál',
          concept: 'Koncept',
          tool: 'Nástroj',
          other: 'Ostatní'
        },
        placeholders: {
          title: 'Např. Úvod do Reactu',
          description: 'Krátký popis obsahu článku...',
          tags: 'React, JavaScript, Frontend',
          author: 'Vaše jméno'
        },
        validation: 'Pouze písmena, čísla a pomlčky'
      }
    },
    
    // Article View
    articleView: {
      title: 'Zobrazení článku',
      noArticle: 'Vyberte článek ze seznamu',
      imageError: 'Obrázek se nepodařilo načíst'
    },
    
    // Thoughts
    thoughts: {
      title: 'Myšlenky',
      addThought: 'Přidat myšlenku',
      placeholder: 'Napište svou myšlenku...',
      noThoughts: 'Zatím žádné myšlenky pro tento článek',
      selectArticle: 'Vyberte článek pro zobrazení myšlenek',
      priority: {
        high: 'Vysoká',
        medium: 'Střední',
        low: 'Nízká'
      },
      timeAgo: {
        now: 'právě teď',
        minute: 'před minutou',
        minutes: 'před {count} minutami',
        hour: 'před hodinou',
        hours: 'před {count} hodinami',
        day: 'včera',
        days: 'před {count} dny',
        week: 'před týdnem',
        weeks: 'před {count} týdny',
        month: 'před měsícem',
        months: 'před {count} měsíci'
      }
    },
    
    // Thought Metadata
    thoughtMetadata: {
      title: 'Metadata myšlenky',
      priority: 'Priorita',
      tags: 'Tagy',
      author: 'Autor',
      notes: 'Poznámky',
      addTag: 'Přidat tag',
      removeTag: 'Odebrat tag',
      noThought: 'Vyberte myšlenku pro editaci metadat'
    },
    
    // Language
    language: {
      czech: 'Čeština',
      english: 'Angličtina'
    }
  },
  
  en: {
    // Common
    loading: 'Loading...',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    close: 'Close',
    yes: 'Yes',
    no: 'No',
    search: 'Search articles...',
    
    // Article List
    articleList: {
      title: 'Article List',
      newArticle: 'New Article',
      noArticles: 'No articles found',
      loadingArticles: 'Loading articles...',
      previous: 'Previous',
      next: 'Next',
      page: 'Page',
      of: 'of',
      newBadge: 'New'
    },
    
    // Menu
    menu: {
      title: 'Menu',
      eyeMode: 'Eye Mode',
      articleList: 'Article List',
      editor: 'Editor',
      articleView: 'Article View',
      thoughts: 'Thoughts',
      metadata: 'Metadata'
    },
    
    // Markdown Editor
    editor: {
      title: 'Markdown Editor',
      newArticle: 'New Article',
      editArticle: 'Editing',
      placeholder: 'Start writing markdown...',
      insertImage: 'Insert image from file',
      insertImageUrl: 'Insert image from URL',
      saveAsDraft: 'Save as draft',
      discardChanges: 'Discard changes',
      import: 'Import',
      export: 'Export',
      importFromJson: 'Import from JSON file',
      exportToJson: 'Export to JSON file',
      words: 'words',
      characters: 'characters',
      unsaved: 'Unsaved',
      selectArticle: 'Select an article from the list to edit',
      
      // Image handling
      imageTooBig: 'is too large (max 5MB)',
      notAnImage: 'is not an image',
      imageAlt: 'Image',
      enterImageUrl: 'Enter image URL:',
      enterImageAlt: 'Enter image description (alt text):',
      
      // Import/Export
      importSuccess: 'Import successful',
      importError: 'Error importing file',
      invalidFormat: 'Invalid file format - missing markdown content',
      noTitle: 'No title',
      unknownId: 'Unknown',
      uncategorized: 'Uncategorized',
      unknownAuthor: 'Unknown',
      noTags: 'None',
      
      // Export modal
      exportModal: {
        title: 'Complete Information for Export',
        articleId: 'Article ID',
        articleTitle: 'Article Title',
        description: 'Article Description',
        category: 'Category',
        tags: 'Tags (comma separated)',
        author: 'Author',
        export: 'Export',
        cancel: 'Cancel',
        selectCategory: '-- Select category --',
        categories: {
          framework: 'Framework',
          tutorial: 'Tutorial',
          concept: 'Concept',
          tool: 'Tool',
          other: 'Other'
        },
        placeholders: {
          title: 'e.g. Introduction to React',
          description: 'Brief description of article content...',
          tags: 'React, JavaScript, Frontend',
          author: 'Your name'
        },
        validation: 'Only letters, numbers and dashes allowed'
      }
    },
    
    // Article View
    articleView: {
      title: 'Article View',
      noArticle: 'Select an article from the list',
      imageError: 'Failed to load image'
    },
    
    // Thoughts
    thoughts: {
      title: 'Thoughts',
      addThought: 'Add Thought',
      placeholder: 'Write your thought...',
      noThoughts: 'No thoughts for this article yet',
      selectArticle: 'Select an article to view thoughts',
      priority: {
        high: 'High',
        medium: 'Medium',
        low: 'Low'
      },
      timeAgo: {
        now: 'just now',
        minute: 'a minute ago',
        minutes: '{count} minutes ago',
        hour: 'an hour ago',
        hours: '{count} hours ago',
        day: 'yesterday',
        days: '{count} days ago',
        week: 'a week ago',
        weeks: '{count} weeks ago',
        month: 'a month ago',
        months: '{count} months ago'
      }
    },
    
    // Thought Metadata
    thoughtMetadata: {
      title: 'Thought Metadata',
      priority: 'Priority',
      tags: 'Tags',
      author: 'Author',
      notes: 'Notes',
      addTag: 'Add tag',
      removeTag: 'Remove tag',
      noThought: 'Select a thought to edit metadata'
    },
    
    // Language
    language: {
      czech: 'Czech',
      english: 'English'
    }
  }
}

// Helper function to get nested translation
export const getTranslation = (translations, key, language = 'cs') => {
  const keys = key.split('.')
  let current = translations[language]
  
  for (const k of keys) {
    if (current && typeof current === 'object' && k in current) {
      current = current[k]
    } else {
      // Fallback to English if Czech translation missing
      if (language === 'cs') {
        return getTranslation(translations, key, 'en')
      }
      return key // Return key if no translation found
    }
  }
  
  return current || key
}

// Hook for easy translation usage
export const useTranslation = (language = 'cs') => {
  const t = (key, replacements = {}) => {
    let translation = getTranslation(translations, key, language)
    
    // Handle placeholder replacements like {count}
    if (typeof translation === 'string' && Object.keys(replacements).length > 0) {
      Object.entries(replacements).forEach(([placeholder, value]) => {
        translation = translation.replace(`{${placeholder}}`, value)
      })
    }
    
    return translation
  }
  
  return { t }
}