// src/utils/article-localization.js
// Utilities for handling multilingual article content
// Does NOT handle article loading or storage

/**
 * Get localized article field value with fallback to Czech or error message
 * @param {Object} article - Article object
 * @param {string} fieldName - Field name (title, description, markdown)
 * @param {string} locale - Current locale (cs, en)
 * @param {Function} formatMessage - Intl formatMessage function
 * @returns {string} - Localized content or fallback message
 */
export const getLocalizedField = (article, fieldName, locale, formatMessage) => {
  if (!article) return ''
  
  // For Czech locale, return original field
  if (locale === 'cs') {
    return article[fieldName] || ''
  }
  
  // For English locale, try EN version first
  if (locale === 'en') {
    const enFieldName = `${fieldName}.en`
    
    // If EN version exists, return it
    if (article[enFieldName]) {
      return article[enFieldName]
    }
    
    // If no EN version, return fallback message
    return formatMessage({ id: 'common.noTranslation' })
  }
  
  // Default fallback
  return article[fieldName] || ''
}

/**
 * Get localized article title
 * @param {Object} article - Article object
 * @param {string} locale - Current locale
 * @param {Function} formatMessage - Intl formatMessage function
 * @returns {string} - Localized title
 */
export const getLocalizedTitle = (article, locale, formatMessage) => {
  return getLocalizedField(article, 'title', locale, formatMessage)
}

/**
 * Get localized article description
 * @param {Object} article - Article object
 * @param {string} locale - Current locale
 * @param {Function} formatMessage - Intl formatMessage function
 * @returns {string} - Localized description
 */
export const getLocalizedDescription = (article, locale, formatMessage) => {
  return getLocalizedField(article, 'description', locale, formatMessage)
}

/**
 * Get localized article markdown content
 * @param {Object} article - Article object
 * @param {string} locale - Current locale
 * @param {Function} formatMessage - Intl formatMessage function
 * @returns {string} - Localized markdown content
 */
export const getLocalizedMarkdown = (article, locale, formatMessage) => {
  return getLocalizedField(article, 'markdown', locale, formatMessage)
}

/**
 * Check if article has English translation for given field
 * @param {Object} article - Article object
 * @param {string} fieldName - Field name to check
 * @returns {boolean} - True if EN translation exists
 */
export const hasEnglishTranslation = (article, fieldName) => {
  if (!article) return false
  const enFieldName = `${fieldName}.en`
  return Boolean(article[enFieldName])
}

/**
 * Get all available locales for an article field
 * @param {Object} article - Article object
 * @param {string} fieldName - Field name to check
 * @returns {Array} - Array of available locale codes
 */
export const getAvailableLocales = (article, fieldName) => {
  if (!article) return []
  
  const locales = []
  
  // Czech is always available if base field exists
  if (article[fieldName]) {
    locales.push('cs')
  }
  
  // Check for English version
  if (article[`${fieldName}.en`]) {
    locales.push('en')
  }
  
  return locales
}