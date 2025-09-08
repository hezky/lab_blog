// src/i18n/index.js
// Internationalization configuration for react-intl
// Does NOT handle dynamic locale switching at runtime

import { createIntl, createIntlCache } from '@formatjs/intl'
import csMessages from './messages/cs'
import enMessages from './messages/en'

// Supported locales
export const LOCALES = {
  CS: 'cs',
  EN: 'en'
}

// Message collections
export const MESSAGES = {
  [LOCALES.CS]: csMessages,
  [LOCALES.EN]: enMessages
}

// Create intl cache for performance
const cache = createIntlCache()

// Language detection helper
export const detectBrowserLanguage = () => {
  const browserLang = navigator.language || navigator.languages[0] || LOCALES.EN
  // Czech variants
  if (browserLang.startsWith('cs')) {
    return LOCALES.CS
  }
  // Default to English for all other languages
  return LOCALES.EN
}

// Get saved language from localStorage
export const getSavedLanguage = () => {
  try {
    const saved = localStorage.getItem('lab-blog-language')
    if (saved && (saved === LOCALES.CS || saved === LOCALES.EN)) {
      return saved
    }
  } catch (error) {
    console.warn('Error accessing localStorage for language:', error)
  }
  return null
}

// Save language to localStorage
export const saveLanguage = (locale) => {
  try {
    localStorage.setItem('lab-blog-language', locale)
  } catch (error) {
    console.warn('Error saving language to localStorage:', error)
  }
}

// Get initial locale
export const getInitialLocale = () => {
  return getSavedLanguage() || detectBrowserLanguage()
}

// Create intl instance (useful for imperative usage)
export const createIntlInstance = (locale = LOCALES.CS) => {
  return createIntl({
    locale,
    messages: MESSAGES[locale] || MESSAGES[LOCALES.CS]
  }, cache)
}

// Format message helper for use outside React components
export const formatMessage = (locale, messageId, values = {}) => {
  const intl = createIntlInstance(locale)
  return intl.formatMessage({ id: messageId }, values)
}

export default {
  LOCALES,
  MESSAGES,
  detectBrowserLanguage,
  getSavedLanguage,
  saveLanguage,
  getInitialLocale,
  createIntlInstance,
  formatMessage
}