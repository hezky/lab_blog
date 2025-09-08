// src/components/ArticleList.jsx
// Column 1: Article list with selection
// Does NOT handle article content loading

import React, { useState, useEffect } from 'react'
import { FaFileAlt, FaSearch, FaTimes, FaPlus, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import Column from './Column'
import ArticleCard from './ArticleCard'
import { fetchArticlesList } from '../utils/github-fetch'
import { getDataPath } from '../utils/config'
import { useIntl, FormattedMessage } from 'react-intl'
import { useLocale } from '../contexts/IntlProvider'
import { getLocalizedTitle, getLocalizedDescription } from '../utils/article-localization'
import './ArticleList.less'

// Flag components for language switcher
const CzechFlag = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 16" className="flag-icon">
    <rect width="24" height="8" fill="#ffffff"/>
    <rect y="8" width="24" height="8" fill="#d7141a"/>
    <polygon points="0,0 12,8 0,16" fill="#11457e"/>
  </svg>
)

const EnglishFlag = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 16" className="flag-icon">
    <rect width="24" height="16" fill="#012169"/>
    <path d="M0,0 L24,16 M24,0 L0,16" stroke="#ffffff" strokeWidth="1.6" fill="none"/>
    <rect x="0" y="6.4" width="24" height="3.2" fill="#ffffff"/>
    <rect x="9.6" y="0" width="4.8" height="16" fill="#ffffff"/>
    <path d="M0,0 L24,16 M24,0 L0,16" stroke="#c8102e" strokeWidth="1" fill="none"/>
    <rect x="0" y="7.2" width="24" height="1.6" fill="#c8102e"/>
    <rect x="10.4" y="0" width="3.2" height="16" fill="#c8102e"/>
  </svg>
)

const ArticleList = ({ isOpen, onToggle, onArticleSelect, onNewArticle, selectedArticle, isCreatingNew, isMobile, isSlideoutMode }) => {
  const intl = useIntl()
  const { locale, toggleLocale, getOppositeLocale } = useLocale()
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  
  const ARTICLES_PER_PAGE = 20

  useEffect(() => {
    fetchArticles()
  }, [])

  useEffect(() => {
    if (articles.length > 0 && !selectedArticle && !isCreatingNew) {
      const newestArticle = [...articles].sort((a, b) => new Date(b.date) - new Date(a.date))[0]
      onArticleSelect(newestArticle)
    }
  }, [articles])

  const fetchArticles = async () => {
    try {
      setLoading(true)
      setError(null)
      
      // Try local data first (more reliable for development)
      try {
        const dataPath = getDataPath('articles.json')
        console.log('Trying to fetch articles from:', dataPath)
        const response = await fetch(dataPath)
        console.log('Response status:', response.status, response.statusText)
        if (response.ok) {
          const data = await response.json()
          console.log('Successfully loaded articles:', data.length, 'articles')
          setArticles(data)
          return // Success, exit early
        }
      } catch (localError) {
        console.log('Local fetch failed, trying GitHub...', localError)
      }
      
      // Try GitHub as fallback
      try {
        const result = await fetchArticlesList()
        if (result && result.success) {
          setArticles(result.data)
          return // Success, exit early
        }
      } catch (githubError) {
        console.log('GitHub fetch failed', githubError)
      }
      
      // If both fail, throw error
      throw new Error('Failed to load articles from both sources')
      
    } catch (err) {
      setError(err.message)
      // Fallback demo data
      setArticles([
        { id: 'demo-1', title: 'Úvod do Reactu', date: '2025-07-19', filename: 'demo-1.json' },
        { id: 'demo-2', title: 'Pokročilý CSS Grid', date: '2025-07-18', filename: 'demo-2.json' },
        { id: 'demo-3', title: 'JavaScript Async/Await', date: '2025-07-17', filename: 'demo-3.json' }
      ])
    } finally {
      setLoading(false)
    }
  }

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.description?.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSearch
  })

  const sortedArticles = [...filteredArticles].sort((a, b) => {
    return new Date(b.date) - new Date(a.date)
  })

  // Stránkování
  const totalPages = Math.ceil(sortedArticles.length / ARTICLES_PER_PAGE)
  const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE
  const endIndex = startIndex + ARTICLES_PER_PAGE
  const paginatedArticles = sortedArticles.slice(startIndex, endIndex)

  // Reset na první stránku při změně vyhledávání
  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm])

  const handlePageChange = (page) => {
    setCurrentPage(page)
    // Scrollovat na začátek seznamu
    document.querySelector('.article-list__items')?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('cs-CZ', { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric' 
    })
  }

  return (
    <Column
      key={locale}
      isOpen={isOpen}
      onToggle={onToggle}
      title={intl.formatMessage({ id: 'articleList.title' })}
      icon={FaFileAlt}
      className={`column--article-list ${isSlideoutMode ? 'column--slideout-mode' : ''} ${isSlideoutMode && isOpen ? 'column--slideout-open' : ''}`}
      isMobile={isMobile}
headerExtra={null}
    >
      <div className="article-list">
        <div className="article-list__header">
          {isSlideoutMode && (
            <div className="article-list__language-switcher">
              <button
                className="article-list__language-button"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  toggleLocale()
                }}
                title={intl.formatMessage(
                  { id: 'language.switchTo' }, 
                  { 
                    language: intl.formatMessage({ 
                      id: getOppositeLocale() === 'cs' ? 'language.czech' : 'language.english' 
                    }) 
                  }
                )}
              >
                {locale === 'cs' ? <EnglishFlag size={20} /> : <CzechFlag size={20} />}
              </button>
            </div>
          )}
          
          <div className="article-list__intro">
            <p className="article-list__subtitle">
              {intl.formatMessage({ id: 'articleList.intro' })}
            </p>
          </div>
          
          <div className="article-list__controls">
            <div className="article-list__search">
              <FaSearch className="article-list__search-icon" />
              <input
                type="text"
                placeholder={intl.formatMessage({ id: 'common.search' })}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="article-list__search-input"
              />
              {searchTerm && (
                <button
                  className="article-list__search-clear"
                  onClick={() => setSearchTerm('')}
                >
                  <FaTimes />
                </button>
              )}
            </div>
            
            {!isSlideoutMode && (
              <button
                className="article-list__new-button"
                onClick={onNewArticle}
                title={intl.formatMessage({ id: 'articleList.newArticle' })}
              >
                <FaPlus className="icon" />
              </button>
            )}
          </div>
        </div>

        {loading && (
          <div className="article-list__message">Načítání článků...</div>
        )}

        {error && (
          <div className="article-list__message article-list__message--error">
            Načítání selhalo. Zobrazují se demo články.
          </div>
        )}

        {!loading && !error && sortedArticles.length === 0 && (
          <div className="article-list__message">
            <p>Žádné články neodpovídají vašemu vyhledávání.</p>
          </div>
        )}

        <div className="article-list__items">
          {paginatedArticles.map((article, index) => {
            const articleDate = new Date(article.date)
            const now = new Date()
            const threeDaysAgo = new Date(now.getTime() - (3 * 24 * 60 * 60 * 1000))
            const isWithinThreeDays = articleDate >= threeDaysAgo
            const globalIndex = startIndex + index
            const isNewest = globalIndex === 0 || isWithinThreeDays
            
            return (
              <div
                key={article.id}
                className={`article-list__card-wrapper ${
                  selectedArticle?.id === article.id && !isCreatingNew ? 'article-list__card-wrapper--selected' : ''
                }`}
              >
                <ArticleCard
                  article={article}
                  onClick={onArticleSelect}
                  isNewest={isNewest}
                />
              </div>
            )
          })}
        </div>

        {!loading && !error && sortedArticles.length > 0 && (
          <div className="article-list__footer">
            <div className="article-list__count">
              Zobrazeno {startIndex + 1}-{Math.min(endIndex, sortedArticles.length)} z {sortedArticles.length} článků
            </div>
            
            {totalPages > 1 && (
              <div className="article-list__pagination">
                <button
                  className="article-list__pagination-btn article-list__pagination-btn--prev"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  title="Předchozí stránka"
                >
                  <FaChevronLeft />
                </button>
                
                <div className="article-list__pagination-pages">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => {
                    // Zobrazit první, poslední a aktuální +/- 1 stránku
                    if (
                      page === 1 || 
                      page === totalPages || 
                      (page >= currentPage - 1 && page <= currentPage + 1)
                    ) {
                      return (
                        <button
                          key={page}
                          className={`article-list__pagination-page ${
                            page === currentPage ? 'article-list__pagination-page--active' : ''
                          }`}
                          onClick={() => handlePageChange(page)}
                        >
                          {page}
                        </button>
                      )
                    }
                    
                    // Zobrazit tečky mezi stránkami
                    if (page === currentPage - 2 || page === currentPage + 2) {
                      return <span key={page} className="article-list__pagination-dots">...</span>
                    }
                    
                    return null
                  })}
                </div>
                
                <button
                  className="article-list__pagination-btn article-list__pagination-btn--next"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  title="Další stránka"
                >
                  <FaChevronRight />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </Column>
  )
}

export default ArticleList