// src/contexts/LanguageContext.jsx
// Language context for managing application localization
// Does NOT handle server-side translation

import React, { createContext, useContext, useState, useEffect } from 'react'

const LanguageContext = createContext()

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

// Language detection helper
const detectBrowserLanguage = () => {
  const browserLang = navigator.language || navigator.languages[0] || 'en'
  // Czech variants
  if (browserLang.startsWith('cs')) {
    return 'cs'
  }
  // Default to English for all other languages
  return 'en'
}

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('cs')
  const [isLoading, setIsLoading] = useState(true)

  // Initialize language on first load
  useEffect(() => {
    const initializeLanguage = () => {
      try {
        // First check localStorage
        const savedLanguage = localStorage.getItem('lab-blog-language')
        
        if (savedLanguage && (savedLanguage === 'cs' || savedLanguage === 'en')) {
          setCurrentLanguage(savedLanguage)
        } else {
          // Fallback to browser detection
          const detectedLanguage = detectBrowserLanguage()
          setCurrentLanguage(detectedLanguage)
          localStorage.setItem('lab-blog-language', detectedLanguage)
        }
      } catch (error) {
        console.warn('Error accessing localStorage for language:', error)
        // Fallback to browser detection if localStorage fails
        setCurrentLanguage(detectBrowserLanguage())
      }
      
      setIsLoading(false)
    }

    initializeLanguage()
  }, [])

  const changeLanguage = (newLanguage) => {
    if (newLanguage === 'cs' || newLanguage === 'en') {
      setCurrentLanguage(newLanguage)
      try {
        localStorage.setItem('lab-blog-language', newLanguage)
      } catch (error) {
        console.warn('Error saving language to localStorage:', error)
      }
    }
  }

  const value = {
    currentLanguage,
    changeLanguage,
    isLoading,
    isCs: currentLanguage === 'cs',
    isEn: currentLanguage === 'en'
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}