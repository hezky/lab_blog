// src/contexts/IntlProvider.jsx
// React-Intl provider with locale management
// Does NOT handle server-side rendering

import React, { useState, useEffect, createContext, useContext } from 'react'
import { IntlProvider as ReactIntlProvider } from 'react-intl'
import { LOCALES, MESSAGES, getInitialLocale, saveLanguage } from '../i18n'

// Context for locale management
const LocaleContext = createContext()

export const useLocale = () => {
  const context = useContext(LocaleContext)
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider')
  }
  return context
}

export const IntlProvider = ({ children }) => {
  const [locale, setLocale] = useState(LOCALES.CS)
  const [isLoading, setIsLoading] = useState(true)

  // Initialize locale on first load
  useEffect(() => {
    const initializeLocale = () => {
      const initialLocale = getInitialLocale()
      setLocale(initialLocale)
      setIsLoading(false)
    }

    initializeLocale()
  }, [])

  // Change locale and persist to localStorage
  const changeLocale = (newLocale) => {
    if (newLocale === LOCALES.CS || newLocale === LOCALES.EN) {
      setLocale(newLocale)
      saveLanguage(newLocale)
    }
  }

  // Toggle between locales
  const toggleLocale = () => {
    const newLocale = locale === LOCALES.CS ? LOCALES.EN : LOCALES.CS
    changeLocale(newLocale)
  }

  const contextValue = {
    locale,
    changeLocale,
    toggleLocale,
    isLoading,
    isCs: locale === LOCALES.CS,
    isEn: locale === LOCALES.EN,
    // Helper for getting opposite locale
    getOppositeLocale: () => locale === LOCALES.CS ? LOCALES.EN : LOCALES.CS,
    // Helper for getting locale-specific data
    getLocaleData: () => ({
      locale,
      messages: MESSAGES[locale],
      rtl: false // Both Czech and English are LTR
    })
  }

  // Show loading state while initializing
  if (isLoading) {
    return <div className="intl-loading" style={{ padding: '20px', textAlign: 'center' }}>Loading...</div>
  }

  return (
    <LocaleContext.Provider value={contextValue}>
      <ReactIntlProvider
        locale={locale}
        messages={MESSAGES[locale]}
        defaultLocale={LOCALES.CS}
        onError={(error) => {
          // Ignore missing translation warnings in development
          if (error.code === 'MISSING_TRANSLATION') {
            return
          }
          // Log other intl errors
          if (import.meta.env.DEV) {
            console.warn('React-Intl Error:', error)
          }
        }}
      >
        {children}
      </ReactIntlProvider>
    </LocaleContext.Provider>
  )
}

export default IntlProvider