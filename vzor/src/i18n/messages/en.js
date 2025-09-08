// src/i18n/messages/en.js
// English translation messages for react-intl
// Does NOT handle dynamic message loading

export const messages = {
  // Common
  'common.loading': 'Loading...',
  'common.save': 'Save',
  'common.cancel': 'Cancel',
  'common.delete': 'Delete',
  'common.edit': 'Edit',
  'common.close': 'Close',
  'common.yes': 'Yes',
  'common.no': 'No',
  'common.search': 'Search articles...',
  
  // Article List
  'articleList.title': 'Article List',
  'articleList.newArticle': 'New Article',
  'articleList.noArticles': 'No articles found',
  'articleList.loadingArticles': 'Loading articles...',
  'articleList.previous': 'Previous',
  'articleList.next': 'Next',
  'articleList.page': 'Page',
  'articleList.of': 'of',
  'articleList.newBadge': 'New',
  'articleList.intro': 'Browse our collection of quality articles about web development, programming, and modern technologies. Find practical guides, tips, and best practices for building better applications.',
  
  // Menu
  'menu.title': 'Menu',
  'menu.eyeMode': 'Eye Mode',
  'menu.articleList': 'Article List',
  'menu.editor': 'Editor',
  'menu.articleView': 'Article View',
  'menu.thoughts': 'Thoughts',
  'menu.metadata': 'Metadata',
  
  // Markdown Editor
  'editor.title': 'Markdown Editor',
  'editor.newArticle': 'New Article',
  'editor.editArticle': 'Editing',
  'editor.placeholder': 'Start writing markdown...',
  'editor.insertImage': 'Insert image from file',
  'editor.insertImageUrl': 'Insert image from URL',
  'editor.saveAsDraft': 'Save as draft',
  'editor.discardChanges': 'Discard changes',
  'editor.import': 'Import',
  'editor.export': 'Export',
  'editor.importFromJson': 'Import from JSON file',
  'editor.exportToJson': 'Export to JSON file',
  'editor.words': 'words',
  'editor.characters': 'characters',
  'editor.unsaved': 'Unsaved',
  'editor.selectArticle': 'Select an article from the list to edit',
  
  // Image handling
  'editor.imageTooBig': 'is too large (max 5MB)',
  'editor.notAnImage': 'is not an image',
  'editor.imageAlt': 'Image',
  'editor.enterImageUrl': 'Enter image URL:',
  'editor.enterImageAlt': 'Enter image description (alt text):',
  
  // Import/Export
  'editor.importSuccess': 'Import successful',
  'editor.importError': 'Error importing file',
  'editor.invalidFormat': 'Invalid file format - missing markdown content',
  'editor.noTitle': 'No title',
  'editor.unknownId': 'Unknown',
  'editor.uncategorized': 'Uncategorized',
  'editor.unknownAuthor': 'Unknown',
  'editor.noTags': 'None',
  'editor.articleTitle': 'Article Title',
  
  // Export modal
  'editor.exportModal.title': 'Complete Information for Export - Step 1/2',
  'editor.exportModal.titleStep2': 'Article Translation - Step 2/2',
  'editor.exportModal.articleId': 'Article ID',
  'editor.exportModal.articleTitle': 'Article Title in Czech',
  'editor.exportModal.articleTitleEn': 'Article Title in English',
  'editor.exportModal.description': 'Article Description in Czech',
  'editor.exportModal.descriptionEn': 'Article Description in English',
  'editor.exportModal.markdownEn': 'Article Translation to English',
  'editor.exportModal.category': 'Category',
  'editor.exportModal.tags': 'Tags (comma separated)',
  'editor.exportModal.author': 'Author',
  'editor.exportModal.export': 'Export',
  'editor.exportModal.next': 'Next',
  'editor.exportModal.back': 'Back',
  'editor.exportModal.cancel': 'Cancel',
  'editor.exportModal.selectCategory': '-- Select category --',
  'editor.exportModal.validation': 'Only letters, numbers and dashes allowed',
  
  // Categories
  'editor.exportModal.categories.framework': 'Framework',
  'editor.exportModal.categories.tutorial': 'Tutorial',
  'editor.exportModal.categories.concept': 'Concept',
  'editor.exportModal.categories.tool': 'Tool',
  'editor.exportModal.categories.other': 'Other',
  
  // Placeholders
  'editor.exportModal.placeholders.title': 'e.g. Introduction to React',
  'editor.exportModal.placeholders.description': 'Brief description of article content...',
  'editor.exportModal.placeholders.tags': 'React, JavaScript, Frontend',
  'editor.exportModal.placeholders.author': 'Your name',
  
  // Article View
  'articleView.title': 'Article View',
  'articleView.noArticle': 'Select an article from the list',
  'articleView.imageError': 'Failed to load image',
  
  // Thoughts
  'thoughts.title': 'Thoughts',
  'thoughts.addThought': 'Add Thought',
  'thoughts.deleteThought': 'Delete thought',
  'thoughts.placeholder': 'Write your thought...',
  'thoughts.noThoughts': 'No thoughts for this article yet',
  'thoughts.selectArticle': 'Select an article to view thoughts',
  'thoughts.tagsSingle': 'tag',
  'thoughts.tagsPlural': 'tags',
  
  // Priority
  'thoughts.priority.high': 'High',
  'thoughts.priority.medium': 'Medium',
  'thoughts.priority.low': 'Low',
  
  // Time ago
  'thoughts.timeAgo.now': 'just now',
  'thoughts.timeAgo.minute': 'a minute ago',
  'thoughts.timeAgo.minutes': '{count} minutes ago',
  'thoughts.timeAgo.hour': 'an hour ago',
  'thoughts.timeAgo.hours': '{count} hours ago',
  'thoughts.timeAgo.day': 'yesterday',
  'thoughts.timeAgo.days': '{count} days ago',
  'thoughts.timeAgo.week': 'a week ago',
  'thoughts.timeAgo.weeks': '{count} weeks ago',
  'thoughts.timeAgo.month': 'a month ago',
  'thoughts.timeAgo.months': '{count} months ago',
  
  // Thought Metadata
  'thoughtMetadata.title': 'Thought Metadata',
  'thoughtMetadata.priority': 'Priority',
  'thoughtMetadata.tags': 'Tags',
  'thoughtMetadata.author': 'Author',
  'thoughtMetadata.notes': 'Notes',
  'thoughtMetadata.created': 'Created',
  'thoughtMetadata.addTag': 'Add tag',
  'thoughtMetadata.removeTag': 'Remove tag',
  'thoughtMetadata.noThought': 'Select a thought to edit metadata',
  
  // Language
  'language.czech': 'Czech',
  'language.english': 'English',
  'language.switchTo': 'Switch to {language}',
  
  // Translation fallback
  'common.noTranslation': 'Translation not available',
}

export default messages