// src/components/ArticleView.jsx
// Column 3: Article display with markdown rendering
// Does NOT handle article editing or menu functionality

import React, { useState, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { FaBook } from 'react-icons/fa'
import { fetchArticleContent as fetchArticleFromGitHub } from '../utils/github-fetch'
import { getDataPath } from '../utils/config'
import { useIntl } from 'react-intl'
import { useLocale } from '../contexts/IntlProvider'
import { getLocalizedMarkdown } from '../utils/article-localization'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import './ArticleView.less'

const ArticleView = ({ isOpen, onToggle, article, onArticleContentLoad, isCreatingNew, newArticleContent, isMobile, hideMode }) => {
  const intl = useIntl()
  const { locale } = useLocale()
  const [articleContent, setArticleContent] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (article) {
      loadArticleContent(article)
    } else if (isCreatingNew) {
      const content = {
        id: 'new-article',
        markdown: newArticleContent || '# Název nového článku\n\nZačněte psát svůj článek zde...'
      }
      setArticleContent(content)
      onArticleContentLoad?.(content)
    } else {
      setArticleContent(null)
    }
  }, [article, isCreatingNew, newArticleContent])

  const loadArticleContent = async (articleData) => {
    try {
      setLoading(true)
      setError(null)
      
      // Check localStorage for draft first
      const draftKey = `article-draft-${articleData.id}`
      const draft = localStorage.getItem(draftKey)
      
      if (draft) {
        const contentWithDraft = { ...articleData, markdown: draft }
        setArticleContent(contentWithDraft)
        onArticleContentLoad?.(contentWithDraft)
      } else if (articleData.filename) {
        // Try local first (more reliable)
        try {
          const articlePath = getDataPath(articleData.filename)
          console.log('Trying to fetch article from:', articlePath)
          const response = await fetch(articlePath)
          console.log('Article response status:', response.status, response.statusText)
          if (response.ok) {
            const data = await response.json()
            // Kombinovat data ze seznamu článků s obsahem článku
            const combinedData = {
              ...articleData, // Data ze seznamu (id, title, date, description, tags, category, metadata.readingTime)
              ...data, // Markdown obsah a metadata.author
              metadata: {
                ...(articleData.metadata || {}), // Zachovat readingTime ze seznamu
                ...(data.metadata || {}), // Přidat author z obsahu
              }
            }
            console.log('Successfully loaded article:', articleData.title)
            setArticleContent(combinedData)
            onArticleContentLoad?.(combinedData)
            return // Success, exit early
          }
        } catch (localError) {
          console.log('Local article fetch failed, trying GitHub...', localError)
        }
        
        // Try GitHub as fallback
        try {
          const result = await fetchArticleFromGitHub(articleData.filename)
          if (result && result.success) {
            // Kombinovat data ze seznamu článků s obsahem z GitHubu
            const combinedData = {
              ...articleData,
              ...result.data,
              metadata: {
                ...(articleData.metadata || {}),
                ...(result.data.metadata || {}),
              }
            }
            setArticleContent(combinedData)
            onArticleContentLoad?.(combinedData)
            return // Success, exit early
          }
        } catch (githubError) {
          console.log('GitHub article fetch failed', githubError)
        }
        
        // If both fail
        throw new Error('Failed to load article content')
      } else {
        // Demo content
        const demoContent = {
          ...articleData,
          markdown: `# ${articleData.title}\n\nToto je ukázkový obsah článku.\n\n## Sekce 1\n\nLorem ipsum dolor sit amet, consectetur adipiscing elit.\n\n## Sekce 2\n\nSed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`
        }
        setArticleContent(demoContent)
        onArticleContentLoad?.(demoContent)
      }
    } catch (err) {
      setError(err.message)
      // Fallback demo content
      setArticleContent({
        ...articleData,
        markdown: `# ${articleData.title}\n\n*Nepodařilo se načíst obsah článku.*`
      })
    } finally {
      setLoading(false)
    }
  }

  const columnClass = `column column--article-view ${isOpen ? 'column--open' : 'column--closed'} ${hideMode ? 'column--hide-mode' : ''}`

  return (
    <div key={locale} className={columnClass}>
      {!hideMode ? (
        <div className="column__header column__header--centered" onClick={onToggle}>
          <FaBook className="column__icon icon" />
          <span className="column__title">{intl.formatMessage({ id: 'articleView.title' })}</span>
        </div>
      ) : (
        <div className="column__header-placeholder" />
      )}
      
      <div className="article-view">
        {isOpen && (
          <div className="article-view__content">
            {loading && (
              <div className="article-view__message">{intl.formatMessage({ id: 'common.loading' })}</div>
            )}

            {error && (
              <div className="article-view__message article-view__message--error">
                {error}
              </div>
            )}

            {!loading && !articleContent && !error && !isCreatingNew && (
              <div className="article-view__empty">
                <FaBook className="article-view__empty-icon icon" />
                <p>{intl.formatMessage({ id: 'articleView.noArticle' })}</p>
              </div>
            )}

            {articleContent && !loading && (
              <article className="article-view__article">
                <ReactMarkdown 
                  remarkPlugins={[remarkGfm]}
                  className="markdown-content"
                  components={{
                  // Custom heading renderer with anchor IDs
                  h1: ({children, ...props}) => {
                    const text = children.toString()
                    const id = text.toLowerCase()
                      .replace(/[^\w\sáčďéěíňóřšťúůýž]/g, '') // Remove special chars but keep Czech
                      .replace(/\s+/g, '-') // Replace spaces with dashes
                      .replace(/[áä]/g, 'a')
                      .replace(/[čć]/g, 'c')
                      .replace(/[ďđ]/g, 'd')
                      .replace(/[éěë]/g, 'e')
                      .replace(/[í]/g, 'i')
                      .replace(/[ň]/g, 'n')
                      .replace(/[óö]/g, 'o')
                      .replace(/[řŕ]/g, 'r')
                      .replace(/[šś]/g, 's')
                      .replace(/[ť]/g, 't')
                      .replace(/[úůü]/g, 'u')
                      .replace(/[ý]/g, 'y')
                      .replace(/[ž]/g, 'z')
                    
                    return <h1 id={id} {...props}>{children}</h1>
                  },
                  
                  h2: ({children, ...props}) => {
                    const text = children.toString()
                    const id = text.toLowerCase()
                      .replace(/[^\w\sáčďéěíňóřšťúůýž]/g, '')
                      .replace(/\s+/g, '-')
                      .replace(/[áä]/g, 'a')
                      .replace(/[čć]/g, 'c')
                      .replace(/[ďđ]/g, 'd')
                      .replace(/[éěë]/g, 'e')
                      .replace(/[í]/g, 'i')
                      .replace(/[ň]/g, 'n')
                      .replace(/[óö]/g, 'o')
                      .replace(/[řŕ]/g, 'r')
                      .replace(/[šś]/g, 's')
                      .replace(/[ť]/g, 't')
                      .replace(/[úůü]/g, 'u')
                      .replace(/[ý]/g, 'y')
                      .replace(/[ž]/g, 'z')
                    
                    return <h2 id={id} {...props}>{children}</h2>
                  },
                  
                  h3: ({children, ...props}) => {
                    const text = children.toString()
                    const id = text.toLowerCase()
                      .replace(/[^\w\sáčďéěíňóřšťúůýž]/g, '')
                      .replace(/\s+/g, '-')
                      .replace(/[áä]/g, 'a')
                      .replace(/[čć]/g, 'c')
                      .replace(/[ďđ]/g, 'd')
                      .replace(/[éěë]/g, 'e')
                      .replace(/[í]/g, 'i')
                      .replace(/[ň]/g, 'n')
                      .replace(/[óö]/g, 'o')
                      .replace(/[řŕ]/g, 'r')
                      .replace(/[šś]/g, 's')
                      .replace(/[ť]/g, 't')
                      .replace(/[úůü]/g, 'u')
                      .replace(/[ý]/g, 'y')
                      .replace(/[ž]/g, 'z')
                    
                    return <h3 id={id} {...props}>{children}</h3>
                  },
                  
                  h4: ({children, ...props}) => {
                    const text = children.toString()
                    const id = text.toLowerCase()
                      .replace(/[^\w\sáčďéěíňóřšťúůýž]/g, '')
                      .replace(/\s+/g, '-')
                      .replace(/[áä]/g, 'a')
                      .replace(/[čć]/g, 'c')
                      .replace(/[ďđ]/g, 'd')
                      .replace(/[éěë]/g, 'e')
                      .replace(/[í]/g, 'i')
                      .replace(/[ň]/g, 'n')
                      .replace(/[óö]/g, 'o')
                      .replace(/[řŕ]/g, 'r')
                      .replace(/[šś]/g, 's')
                      .replace(/[ť]/g, 't')
                      .replace(/[úůü]/g, 'u')
                      .replace(/[ý]/g, 'y')
                      .replace(/[ž]/g, 'z')
                    
                    return <h4 id={id} {...props}>{children}</h4>
                  },
                  
                  // Custom link renderer for smooth scrolling to anchors
                  a: ({href, children, ...props}) => {
                    // Check if it's an internal anchor link
                    if (href && href.startsWith('#')) {
                      return (
                        <a 
                          href={href} 
                          {...props}
                          onClick={(e) => {
                            e.preventDefault()
                            const targetId = href.substring(1)
                            const targetElement = document.getElementById(targetId)
                            
                            if (targetElement) {
                              targetElement.scrollIntoView({
                                behavior: 'smooth',
                                block: 'start'
                              })
                              // Add highlight effect
                              targetElement.style.backgroundColor = 'rgba(120, 188, 196, 0.2)'
                              setTimeout(() => {
                                targetElement.style.backgroundColor = ''
                              }, 2000)
                            }
                          }}
                          style={{
                            color: '#78BCC4',
                            textDecoration: 'underline',
                            cursor: 'pointer'
                          }}
                        >
                          {children}
                        </a>
                      )
                    }
                    
                    // External links - open in new tab
                    return (
                      <a 
                        href={href} 
                        {...props}
                        target="_blank" 
                        rel="noopener noreferrer"
                        style={{
                          color: '#78BCC4',
                          textDecoration: 'underline'
                        }}
                      >
                        {children}
                      </a>
                    )
                  },
                  
                  img: ({node, ...props}) => {
                    const [imageError, setImageError] = useState(false)
                    
                    if (imageError) {
                      return (
                        <div style={{
                          maxWidth: '100%',
                          height: '200px',
                          borderRadius: '8px',
                          margin: '2rem 0',
                          border: '2px dashed #666',
                          background: '#333',
                          color: '#999',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: '1rem',
                          textAlign: 'center'
                        }}>
                          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🖼️</div>
                          <div style={{ fontWeight: 'bold' }}>
                            {intl.formatMessage({ id: 'articleView.imageError' })}
                          </div>
                          <div style={{ fontSize: '0.9rem', marginTop: '0.5rem', opacity: 0.7 }}>
                            {props.alt || 'Název obrázku'}
                          </div>
                          <div style={{ fontSize: '0.8rem', marginTop: '0.25rem', opacity: 0.5 }}>
                            {props.src}
                          </div>
                        </div>
                      )
                    }
                    
                    return (
                      <img 
                        {...props} 
                        style={{
                          maxWidth: '100%',
                          height: 'auto',
                          borderRadius: '8px',
                          margin: '2rem 0',
                          border: '1px solid var(--color-border)',
                          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                          transition: 'transform 0.3s ease'
                        }}
                        onError={(e) => {
                          console.log('Image failed to load:', props.src)
                          setImageError(true)
                        }}
                        onLoad={(e) => {
                          console.log('Image loaded successfully:', props.src)
                        }}
                      />
                    )
                  },
                  
                  code({node, inline, className, children, ...props}) {
                    const match = /language-(\w+)/.exec(className || '')
                    const language = match ? match[1] : ''
                    
                    if (!inline && match) {
                      return (
                        <div className={`language-${language}`} data-language={language}>
                          <SyntaxHighlighter
                            language={language}
                            style={vscDarkPlus}
                            customStyle={{
                              margin: 0,
                              borderRadius: '8px',
                              fontSize: '14px',
                              padding: '1.5rem',
                            }}
                            PreTag="div"
                            {...props}
                          >
                            {String(children).replace(/\n$/, '')}
                          </SyntaxHighlighter>
                        </div>
                      )
                    }
                    
                    return (
                      <code className={className} {...props}>
                        {children}
                      </code>
                    )
                  }
                }}
              >
                {getLocalizedMarkdown(articleContent, locale, intl.formatMessage)}
              </ReactMarkdown>
            </article>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default ArticleView