// src/App.jsx
// Main application component managing column state
// Does NOT handle routing or data persistence

import React, { useState, useEffect } from 'react'
import ArticleList from './components/ArticleList'
import MenuView from './components/MenuView'
import MarkdownEditor from './components/MarkdownEditor'
import ArticleView from './components/ArticleView'
import Thoughts from './components/Thoughts'
import ThoughtMetadata from './components/ThoughtMetadata'
import { IntlProvider } from './contexts/IntlProvider'
import './styles/app.less'

function App() {
  const [columnStates, setColumnStates] = useState({
    articleList: true,
    markdownEditor: false,
    articleView: true,
    thoughts: false,
    thoughtMetadata: false
  })
  
  // Eye mode localStorage helpers
  const getEyeStateFromStorage = () => {
    try {
      const saved = localStorage.getItem('lab-blog-eye-mode')
      return saved === 'true'
    } catch (error) {
      console.warn('Error accessing localStorage for eye mode:', error)
      return false
    }
  }

  const saveEyeStateToStorage = (state) => {
    try {
      localStorage.setItem('lab-blog-eye-mode', state.toString())
    } catch (error) {
      console.warn('Error saving eye mode to localStorage:', error)
    }
  }

  const [eyeState, setEyeState] = useState(getEyeStateFromStorage)

  const [isMobile, setIsMobile] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(null)
  const [isSlideoutMode, setIsSlideoutMode] = useState(false)
  const [articleListOpen, setArticleListOpen] = useState(false)
  
  const [selectedArticle, setSelectedArticle] = useState(null)
  const [selectedArticleContent, setSelectedArticleContent] = useState(null)
  const [selectedThought, setSelectedThought] = useState(null)
  const [thoughts, setThoughts] = useState([])
  const [isCreatingNew, setIsCreatingNew] = useState(false)
  const [newArticleContent, setNewArticleContent] = useState('')

  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth
      setIsMobile(width <= 768)
      
      // Auto-disable eye mode when screen < 1300px
      if (width < 1300 && eyeState) {
        handleEyeStateChange(false)
      }
      
      // Slideout mode when screen < 1300px
      setIsSlideoutMode(width < 1300)
    }
    
    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)
    return () => window.removeEventListener('resize', checkScreenSize)
  }, [eyeState])

  // Eye state handler with localStorage persistence
  const handleEyeStateChange = (newState) => {
    setEyeState(newState)
    saveEyeStateToStorage(newState)
  }

  const toggleColumn = (columnName) => {
    if (isMobile && columnName !== 'articleView') {
      setMobileMenuOpen(mobileMenuOpen === columnName ? null : columnName)
    } else {
      setColumnStates(prev => ({
        ...prev,
        [columnName]: !prev[columnName]
      }))
    }
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(null)
  }

  const toggleArticleListSlideout = () => {
    setArticleListOpen(!articleListOpen)
  }

  const handleArticleSelect = (article) => {
    setSelectedArticle(article)
    setSelectedArticleContent(null) // Reset content when selecting new article
    setIsCreatingNew(false) // Exit new creation mode
    if (isMobile) {
      closeMobileMenu()
    }
    if (isSlideoutMode) {
      setArticleListOpen(false)
    }
  }

  const handleNewArticle = () => {
    setSelectedArticle(null)
    setSelectedArticleContent(null)
    setIsCreatingNew(true)
    setNewArticleContent('# Název nového článku\n\nZačněte psát svůj článek zde...')
    // Open editor if it's closed
    if (!columnStates.markdownEditor) {
      setColumnStates(prev => ({ ...prev, markdownEditor: true }))
    }
  }

  const handleNewArticleContentChange = (content) => {
    setNewArticleContent(content)
  }

  const handleThoughtSelect = (thought) => {
    setSelectedThought(thought)
    if (!columnStates.thoughtMetadata) {
      setColumnStates(prev => ({ ...prev, thoughtMetadata: true }))
    }
  }

  const handleThoughtUpdate = (updatedThought) => {
    setThoughts(prev => prev.map(t => 
      t.id === updatedThought.id ? updatedThought : t
    ))
    setSelectedThought(updatedThought)
  }

  const handleThoughtAdd = (newThought) => {
    const thought = {
      ...newThought,
      id: Date.now().toString(),
      articleId: selectedArticle?.id,
      createdAt: new Date().toISOString()
    }
    setThoughts(prev => [...prev, thought])
  }

  const handleThoughtDelete = (thoughtId) => {
    setThoughts(prev => prev.filter(t => t.id !== thoughtId))
    if (selectedThought?.id === thoughtId) {
      setSelectedThought(null)
    }
  }

  const articleThoughts = thoughts.filter(t => t.articleId === selectedArticle?.id)

  return (
    <div className="app-layout">
      {isSlideoutMode && (
        <button 
          className="article-list-toggle"
          onClick={toggleArticleListSlideout}
          aria-label="Toggle article list"
          title="Seznam článků"
        >
          <span className="article-list-toggle__icon">☰</span>
        </button>
      )}
      
      <ArticleList
        isOpen={isSlideoutMode ? articleListOpen : (isMobile ? mobileMenuOpen === 'articleList' : columnStates.articleList)}
        onToggle={isSlideoutMode ? toggleArticleListSlideout : () => toggleColumn('articleList')}
        onArticleSelect={handleArticleSelect}
        onNewArticle={handleNewArticle}
        selectedArticle={selectedArticle}
        isCreatingNew={isCreatingNew}
        isMobile={isMobile}
        isSlideoutMode={isSlideoutMode}
      />
      
      {isSlideoutMode && articleListOpen && (
        <div 
          className="slideout-overlay"
          onClick={toggleArticleListSlideout}
        />
      )}
      
      {!isSlideoutMode && (
        <MenuView
          columnStates={columnStates}
          onColumnToggle={toggleColumn}
          eyeState={eyeState}
          setEyeState={handleEyeStateChange}
        />
      )}
      
      {eyeState && (
        <MarkdownEditor
          isOpen={isMobile ? mobileMenuOpen === 'markdownEditor' : columnStates.markdownEditor}
          onToggle={() => toggleColumn('markdownEditor')}
          article={selectedArticle}
          articleContent={selectedArticleContent}
          isCreatingNew={isCreatingNew}
          newArticleContent={newArticleContent}
          onNewArticleContentChange={handleNewArticleContentChange}
          isMobile={isMobile}
        />
      )}
      
      <ArticleView
        isOpen={columnStates.articleView}
        onToggle={() => toggleColumn('articleView')}
        article={selectedArticle}
        onArticleContentLoad={setSelectedArticleContent}
        isCreatingNew={isCreatingNew}
        newArticleContent={newArticleContent}
        isMobile={isMobile}
        hideMode={!eyeState}
      />
      
      {eyeState && (
        <Thoughts
          isOpen={isMobile ? mobileMenuOpen === 'thoughts' : columnStates.thoughts}
          onToggle={() => toggleColumn('thoughts')}
          thoughts={articleThoughts}
          selectedThought={selectedThought}
          onThoughtSelect={handleThoughtSelect}
          onThoughtAdd={handleThoughtAdd}
          onThoughtDelete={handleThoughtDelete}
          isMobile={isMobile}
        />
      )}
      
      {eyeState && (
        <ThoughtMetadata
          isOpen={isMobile ? mobileMenuOpen === 'thoughtMetadata' : columnStates.thoughtMetadata}
          onToggle={() => toggleColumn('thoughtMetadata')}
          thought={selectedThought}
          onThoughtUpdate={handleThoughtUpdate}
          isMobile={isMobile}
        />
      )}
      
      {isMobile && mobileMenuOpen && (
        <div
          className="mobile-menu-overlay mobile-menu-overlay--visible"
          onClick={closeMobileMenu}
        />
      )}
    </div>
  )
}

// Wrap App with IntlProvider
const AppWithIntl = () => {
  return (
    <IntlProvider>
      <App />
    </IntlProvider>
  )
}

export default AppWithIntl