// src/components/MarkdownEditor.jsx
// Column 2: Markdown editor for writing articles
// Does NOT handle article saving to server

import React, { useState, useEffect } from 'react'
import { FaEdit, FaSave, FaTimes, FaImage, FaLink, FaDownload, FaUpload } from 'react-icons/fa'
import Column from './Column'
import { useIntl, FormattedMessage } from 'react-intl'
import { useLocale } from '../contexts/IntlProvider'
import './MarkdownEditor.less'

const MarkdownEditor = ({ isOpen, onToggle, article, articleContent, isCreatingNew, newArticleContent, onNewArticleContentChange, isMobile }) => {
  const intl = useIntl()
  const { locale } = useLocale()
  const [content, setContent] = useState('')
  const [isDirty, setIsDirty] = useState(false)

  useEffect(() => {
    if (isCreatingNew && newArticleContent !== undefined) {
      setContent(newArticleContent)
      setIsDirty(false)
    } else if (articleContent?.markdown) {
      setContent(articleContent.markdown)
      setIsDirty(false)
    } else if (article && !articleContent) {
      // Reset when article changes but content not loaded yet
      setContent('')
      setIsDirty(false)
    }
  }, [article, articleContent, isCreatingNew, newArticleContent])

  const handleContentChange = (e) => {
    const newContent = e.target.value
    setContent(newContent)
    setIsDirty(true)
    
    // If creating new article, update parent state for live preview
    if (isCreatingNew && onNewArticleContentChange) {
      onNewArticleContentChange(newContent)
    }
  }

  const handleSave = () => {
    // Save to localStorage for now
    if (isCreatingNew) {
      const key = `new-article-draft`
      localStorage.setItem(key, content)
      setIsDirty(false)
    } else if (article) {
      const key = `article-draft-${article.id}`
      localStorage.setItem(key, content)
      setIsDirty(false)
    }
  }

  const handleDiscard = () => {
    if (isCreatingNew) {
      setContent('# Název nového článku\n\nZačněte psát svůj článek zde...')
      setIsDirty(false)
    } else if (articleContent?.markdown) {
      setContent(articleContent.markdown)
      setIsDirty(false)
    }
  }

  const getWordCount = () => {
    return content.trim().split(/\s+/).filter(word => word.length > 0).length
  }

  const getCharCount = () => {
    return content.length
  }

  const handleImageInsert = () => {
    const textarea = document.querySelector('.markdown-editor__textarea')
    if (!textarea) {
      alert('Editor není dostupný')
      return
    }
    
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.multiple = true
    input.onchange = (event) => {
      const files = Array.from(event.target.files)
      if (files.length > 0) {
        let imageMarkdown = ''
        
        files.forEach((file, index) => {
          // Validate file size (max 5MB)
          if (file.size > 5 * 1024 * 1024) {
            alert(`${intl.formatMessage({ id: 'editor.imageAlt' })} ${file.name} ${intl.formatMessage({ id: 'editor.imageTooBig' })}`)
            return
          }
          
          // Validate file type
          if (!file.type.startsWith('image/')) {
            alert(`${file.name} ${intl.formatMessage({ id: 'editor.notAnImage' })}`)
            return
          }
          
          // Create a URL for the image (for local preview)
          const imageUrl = URL.createObjectURL(file)
          const imageName = file.name.replace(/\.[^/.]+$/, '') // Remove extension
          const imageAlt = `${intl.formatMessage({ id: 'editor.imageAlt' })} ${index + 1}: ${imageName}`
          
          // Add newlines only if needed
          const prefix = index === 0 ? '\n' : ''
          imageMarkdown += `${prefix}![${imageAlt}](${imageUrl} "${imageName}")\n\n`
          
          // Store image info for potential future upload
          console.log('Image prepared:', {
            name: file.name,
            size: `${(file.size / 1024).toFixed(1)} KB`,
            type: file.type,
            url: imageUrl
          })
        })
        
        // Get cursor position
        const startPos = textarea.selectionStart
        const endPos = textarea.selectionEnd
        
        // Insert at cursor position
        const beforeCursor = content.substring(0, startPos)
        const afterCursor = content.substring(endPos)
        const newContent = beforeCursor + imageMarkdown + afterCursor
        
        setContent(newContent)
        setIsDirty(true)
        
        // Set cursor position after inserted content
        setTimeout(() => {
          const newCursorPos = startPos + imageMarkdown.length
          textarea.focus()
          textarea.setSelectionRange(newCursorPos, newCursorPos)
        }, 0)
        
        if (isCreatingNew && onNewArticleContentChange) {
          onNewArticleContentChange(newContent)
        }
      }
    }
    input.click()
  }
  
  const handleImageFromUrl = () => {
    const textarea = document.querySelector('.markdown-editor__textarea')
    if (!textarea) {
      alert('Editor není dostupný')
      return
    }
    
    const url = prompt(intl.formatMessage({ id: 'editor.enterImageUrl' }))
    if (url && url.trim()) {
      const imageAlt = prompt(intl.formatMessage({ id: 'editor.enterImageAlt' })) || intl.formatMessage({ id: 'editor.imageAlt' })
      const imageMarkdown = `\n![${imageAlt}](${url.trim()})\n\n`
      
      // Get cursor position
      const startPos = textarea.selectionStart
      const endPos = textarea.selectionEnd
      
      // Insert at cursor position
      const beforeCursor = content.substring(0, startPos)
      const afterCursor = content.substring(endPos)
      const newContent = beforeCursor + imageMarkdown + afterCursor
      
      setContent(newContent)
      setIsDirty(true)
      
      // Set cursor position after inserted content
      setTimeout(() => {
        const newCursorPos = startPos + imageMarkdown.length
        textarea.focus()
        textarea.setSelectionRange(newCursorPos, newCursorPos)
      }, 0)
      
      if (isCreatingNew && onNewArticleContentChange) {
        onNewArticleContentChange(newContent)
      }
    }
  }

  const handleExport = () => {
    // State for multi-step modal
    let currentStep = 1
    let formData = {}
    
    const createModal = () => {
      const modal = document.createElement('div')
      modal.className = 'export-modal'
      return modal
    }
    
    const showStep1 = () => {
      const modal = createModal()
      modal.innerHTML = `
        <div class="export-modal__backdrop"></div>
        <div class="export-modal__content">
          <h2>${intl.formatMessage({ id: 'editor.exportModal.title' })}</h2>
          <form id="export-form-step1">
            <div class="export-modal__field">
              <label for="export-id">${intl.formatMessage({ id: 'editor.exportModal.articleId' })}:</label>
              <input type="text" id="export-id" required 
                     value="${isCreatingNew ? `article-${Date.now()}` : article?.id || `article-${Date.now()}`}"
                     pattern="[a-zA-Z0-9-]+"
                     title="${intl.formatMessage({ id: 'editor.exportModal.validation' })}">
            </div>
            
            <div class="export-modal__field">
              <label for="export-title">${intl.formatMessage({ id: 'editor.exportModal.articleTitle' })}:</label>
              <input type="text" id="export-title" required 
                     value="${isCreatingNew ? '' : article?.title || ''}"
                     placeholder="${intl.formatMessage({ id: 'editor.exportModal.placeholders.title' })}">
            </div>
            
            <div class="export-modal__field">
              <label for="export-title-en">${intl.formatMessage({ id: 'editor.exportModal.articleTitleEn' })}:</label>
              <input type="text" id="export-title-en"
                     value="${isCreatingNew ? '' : article?.['title.en'] || ''}"
                     placeholder="${intl.formatMessage({ id: 'editor.exportModal.placeholders.title' })}">
            </div>
            
            <div class="export-modal__field">
              <label for="export-description">${intl.formatMessage({ id: 'editor.exportModal.description' })}:</label>
              <textarea id="export-description" required rows="3"
                        placeholder="${intl.formatMessage({ id: 'editor.exportModal.placeholders.description' })}">${article?.description || ''}</textarea>
            </div>
            
            <div class="export-modal__field">
              <label for="export-description-en">${intl.formatMessage({ id: 'editor.exportModal.descriptionEn' })}:</label>
              <textarea id="export-description-en" rows="3"
                        placeholder="${intl.formatMessage({ id: 'editor.exportModal.placeholders.description' })}">${article?.['description.en'] || ''}</textarea>
            </div>
            
            <div class="export-modal__field">
              <label for="export-category">${intl.formatMessage({ id: 'editor.exportModal.category' })}:</label>
              <select id="export-category" required>
                <option value="">${intl.formatMessage({ id: 'editor.exportModal.selectCategory' })}</option>
                <option value="framework" ${article?.category === 'framework' ? 'selected' : ''}>${intl.formatMessage({ id: 'editor.exportModal.categories.framework' })}</option>
                <option value="tutorial" ${article?.category === 'tutorial' ? 'selected' : ''}>${intl.formatMessage({ id: 'editor.exportModal.categories.tutorial' })}</option>
                <option value="concept" ${article?.category === 'concept' ? 'selected' : ''}>${intl.formatMessage({ id: 'editor.exportModal.categories.concept' })}</option>
                <option value="tool" ${article?.category === 'tool' ? 'selected' : ''}>${intl.formatMessage({ id: 'editor.exportModal.categories.tool' })}</option>
                <option value="other" ${article?.category === 'other' ? 'selected' : ''}>${intl.formatMessage({ id: 'editor.exportModal.categories.other' })}</option>
              </select>
            </div>
            
            <div class="export-modal__field">
              <label for="export-tags">${intl.formatMessage({ id: 'editor.exportModal.tags' })}:</label>
              <input type="text" id="export-tags" 
                     value="${article?.tags?.join(', ') || ''}"
                     placeholder="${intl.formatMessage({ id: 'editor.exportModal.placeholders.tags' })}">
            </div>
            
            <div class="export-modal__field">
              <label for="export-author">${intl.formatMessage({ id: 'editor.exportModal.author' })}:</label>
              <input type="text" id="export-author" 
                     value="${article?.metadata?.author || ''}"
                     placeholder="${intl.formatMessage({ id: 'editor.exportModal.placeholders.author' })}">
            </div>
            
            <div class="export-modal__buttons">
              <button type="submit" class="export-modal__button export-modal__button--primary">
                ${intl.formatMessage({ id: 'editor.exportModal.next' })}
              </button>
              <button type="button" class="export-modal__button export-modal__button--cancel">
                ${intl.formatMessage({ id: 'editor.exportModal.cancel' })}
              </button>
            </div>
          </form>
        </div>
      `
      return modal
    }
    
    const showStep2 = (previousData) => {
      const modal = createModal()
      modal.innerHTML = `
        <div class="export-modal__backdrop"></div>
        <div class="export-modal__content">
          <h2>${intl.formatMessage({ id: 'editor.exportModal.titleStep2' })}</h2>
          <form id="export-form-step2">
            <div class="export-modal__field">
              <label for="export-markdown-en">${intl.formatMessage({ id: 'editor.exportModal.markdownEn' })}:</label>
              <textarea id="export-markdown-en" rows="15"
                        placeholder="# Article title in English...&#10;&#10;Content in English..."
                        style="font-family: 'Courier New', monospace; font-size: 13px;">${article?.['markdown.en'] || ''}</textarea>
            </div>
            
            <div class="export-modal__buttons">
              <button type="button" class="export-modal__button export-modal__button--secondary" id="back-button">
                ${intl.formatMessage({ id: 'editor.exportModal.back' })}
              </button>
              <button type="submit" class="export-modal__button export-modal__button--primary">
                ${intl.formatMessage({ id: 'editor.exportModal.export' })}
              </button>
              <button type="button" class="export-modal__button export-modal__button--cancel">
                ${intl.formatMessage({ id: 'editor.exportModal.cancel' })}
              </button>
            </div>
          </form>
        </div>
      `
      return modal
    }
    
    // Add styles
    const style = document.createElement('style')
    style.textContent = `
      .export-modal {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 9999;
      }
      
      .export-modal__backdrop {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.7);
      }
      
      .export-modal__content {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: #1a1a1a;
        border: 1px solid #333;
        border-radius: 8px;
        padding: 24px;
        max-width: 500px;
        width: 90%;
        max-height: 90vh;
        overflow-y: auto;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
      }
      
      .export-modal__content h2 {
        margin: 0 0 20px 0;
        color: #fff;
        font-size: 20px;
      }
      
      .export-modal__field {
        margin-bottom: 16px;
      }
      
      .export-modal__field label {
        display: block;
        margin-bottom: 6px;
        color: #ccc;
        font-size: 14px;
      }
      
      .export-modal__field input,
      .export-modal__field textarea,
      .export-modal__field select {
        width: 100%;
        padding: 8px 12px;
        background: #2a2a2a;
        border: 1px solid #444;
        border-radius: 4px;
        color: #fff;
        font-size: 14px;
        font-family: inherit;
      }
      
      .export-modal__field input:focus,
      .export-modal__field textarea:focus,
      .export-modal__field select:focus {
        outline: none;
        border-color: #78BCC4;
      }
      
      .export-modal__buttons {
        display: flex;
        gap: 12px;
        margin-top: 24px;
        justify-content: flex-end;
      }
      
      .export-modal__button {
        padding: 8px 16px;
        border: none;
        border-radius: 4px;
        font-size: 14px;
        cursor: pointer;
        transition: all 0.2s;
      }
      
      .export-modal__button--primary {
        background: #78BCC4;
        color: #002C3E;
      }
      
      .export-modal__button--primary:hover {
        background: #5FA3AB;
      }
      
      .export-modal__button--cancel {
        background: #444;
        color: #ccc;
      }
      
      .export-modal__button--cancel:hover {
        background: #555;
      }
      
      .export-modal__button--secondary {
        background: #666;
        color: #fff;
      }
      
      .export-modal__button--secondary:hover {
        background: #777;
      }
    `
    
    // Start with step 1
    let currentModal = showStep1()
    document.head.appendChild(style)
    document.body.appendChild(currentModal)
    
    const cleanup = () => {
      if (currentModal && document.body.contains(currentModal)) {
        document.body.removeChild(currentModal)
      }
      if (document.head.contains(style)) {
        document.head.removeChild(style)
      }
    }
    
    const setupStep1Handlers = (modal) => {
      const form = modal.querySelector('#export-form-step1')
      const cancelBtn = modal.querySelector('.export-modal__button--cancel')
      
      cancelBtn.addEventListener('click', cleanup)
      modal.querySelector('.export-modal__backdrop').addEventListener('click', cleanup)
      
      form.addEventListener('submit', (e) => {
        e.preventDefault()
        
        // Collect Step 1 data
        formData = {
          id: modal.querySelector('#export-id').value.trim(),
          title: modal.querySelector('#export-title').value.trim(),
          titleEn: modal.querySelector('#export-title-en').value.trim(),
          description: modal.querySelector('#export-description').value.trim(),
          descriptionEn: modal.querySelector('#export-description-en').value.trim(),
          category: modal.querySelector('#export-category').value,
          tags: modal.querySelector('#export-tags').value
            .split(',')
            .map(tag => tag.trim())
            .filter(tag => tag.length > 0),
          author: modal.querySelector('#export-author').value.trim()
        }
        
        // Remove step 1 modal and show step 2
        document.body.removeChild(currentModal)
        currentModal = showStep2(formData)
        document.body.appendChild(currentModal)
        setupStep2Handlers(currentModal)
      })
    }
    
    const setupStep2Handlers = (modal) => {
      const form = modal.querySelector('#export-form-step2')
      const backBtn = modal.querySelector('#back-button')
      const cancelBtn = modal.querySelector('.export-modal__button--cancel')
      
      cancelBtn.addEventListener('click', cleanup)
      modal.querySelector('.export-modal__backdrop').addEventListener('click', cleanup)
      
      backBtn.addEventListener('click', () => {
        // Go back to step 1
        document.body.removeChild(currentModal)
        currentModal = showStep1()
        document.body.appendChild(currentModal)
        
        // Restore previous data
        setTimeout(() => {
          if (formData.id) currentModal.querySelector('#export-id').value = formData.id
          if (formData.title) currentModal.querySelector('#export-title').value = formData.title
          if (formData.titleEn) currentModal.querySelector('#export-title-en').value = formData.titleEn
          if (formData.description) currentModal.querySelector('#export-description').value = formData.description
          if (formData.descriptionEn) currentModal.querySelector('#export-description-en').value = formData.descriptionEn
          if (formData.category) currentModal.querySelector('#export-category').value = formData.category
          if (formData.tags.length > 0) currentModal.querySelector('#export-tags').value = formData.tags.join(', ')
          if (formData.author) currentModal.querySelector('#export-author').value = formData.author
        }, 0)
        
        setupStep1Handlers(currentModal)
      })
      
      form.addEventListener('submit', (e) => {
        e.preventDefault()
        
        // Collect Step 2 data
        const markdownEn = modal.querySelector('#export-markdown-en').value.trim()
        
        // Generate automatic data
        const now = new Date()
        const dateStr = now.toISOString().split('T')[0] // YYYY-MM-DD
        const readingTime = `${Math.ceil(getWordCount() / 200)} min`
        
        // Create complete export data with both Czech and English versions
        const exportData = {
          id: formData.id,
          title: formData.title,
          date: dateStr,
          description: formData.description,
          tags: formData.tags,
          category: formData.category,
          markdown: content,
          metadata: {
            author: formData.author || "Neznámý autor",
            readingTime: readingTime
          }
        }
        
        // Add English versions if provided
        if (formData.titleEn) {
          exportData['title.en'] = formData.titleEn
        }
        
        if (formData.descriptionEn) {
          exportData['description.en'] = formData.descriptionEn
        }
        
        if (markdownEn) {
          exportData['markdown.en'] = markdownEn
        }
        
        // Create and download file
        const dataStr = JSON.stringify(exportData, null, 2)
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)
        
        const linkElement = document.createElement('a')
        linkElement.setAttribute('href', dataUri)
        linkElement.setAttribute('download', `${formData.id}.json`)
        linkElement.click()
        
        cleanup()
      })
    }
    
    // Setup handlers for step 1
    setupStep1Handlers(currentModal)
  }

  const handleImport = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'application/json'
    input.onchange = (event) => {
      const file = event.target.files[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (e) => {
          try {
            const importData = JSON.parse(e.target.result)
            
            // Podpora starého formátu (pro zpětnou kompatibilitu)
            if (importData.content && !importData.markdown) {
              setContent(importData.content)
              setIsDirty(true)
              
              if (isCreatingNew && onNewArticleContentChange) {
                onNewArticleContentChange(importData.content)
              }
              
              alert(`${intl.formatMessage({ id: 'editor.importSuccess' })}: "${importData.title || intl.formatMessage({ id: 'editor.noTitle' })}"`)
            }
            // Nový formát
            else if (importData.markdown) {
              setContent(importData.markdown)
              setIsDirty(true)
              
              if (isCreatingNew && onNewArticleContentChange) {
                onNewArticleContentChange(importData.markdown)
              }
              
              // Zobrazit informace o importovaném článku
              const info = [
                `${intl.formatMessage({ id: 'editor.articleTitle' })}: ${importData.title || intl.formatMessage({ id: 'editor.noTitle' })}`,
                `ID: ${importData.id || intl.formatMessage({ id: 'editor.unknownId' })}`,
                `${intl.formatMessage({ id: 'editor.exportModal.category' })}: ${importData.category || intl.formatMessage({ id: 'editor.uncategorized' })}`,
                `${intl.formatMessage({ id: 'editor.exportModal.author' })}: ${importData.metadata?.author || intl.formatMessage({ id: 'editor.unknownAuthor' })}`,
                `${intl.formatMessage({ id: 'editor.exportModal.tags' })}: ${importData.tags?.join(', ') || intl.formatMessage({ id: 'editor.noTags' })}`
              ].join('\n')
              
              alert(`${intl.formatMessage({ id: 'editor.importSuccess' })}!\n\n${info}`)
            } else {
              alert(intl.formatMessage({ id: 'editor.invalidFormat' }))
            }
          } catch (error) {
            alert(intl.formatMessage({ id: 'editor.importError' }) + ': ' + error.message)
          }
        }
        reader.readAsText(file)
      }
    }
    input.click()
  }

  return (
    <Column
      key={locale}
      isOpen={isOpen}
      onToggle={onToggle}
      title={intl.formatMessage({ id: 'editor.title' })}
      icon={FaEdit}
      className="column--markdown-editor"
      isMobile={isMobile}
    >
      <div className="markdown-editor">
        {(article || isCreatingNew) ? (
          <>
            <div className="markdown-editor__toolbar">
              <div className="markdown-editor__title">
                {isCreatingNew ? intl.formatMessage({ id: 'editor.newArticle' }) : `${intl.formatMessage({ id: 'editor.editArticle' })}: ${article.title}`}
              </div>
              <div className="markdown-editor__actions">
                <button
                  className="markdown-editor__button markdown-editor__button--image"
                  onClick={handleImageInsert}
                  title={intl.formatMessage({ id: 'editor.insertImage' })}
                >
                  <FaImage className="icon" />
                </button>
                <button
                  className="markdown-editor__button markdown-editor__button--image-url"
                  onClick={handleImageFromUrl}
                  title={intl.formatMessage({ id: 'editor.insertImageUrl' })}
                >
                  <FaLink className="icon" />
                </button>
                {isDirty && (
                  <>
                    <button
                      className="markdown-editor__button markdown-editor__button--save"
                      onClick={handleSave}
                      title={intl.formatMessage({ id: 'editor.saveAsDraft' })}
                    >
                      <FaSave className="icon" />
                    </button>
                    <button
                      className="markdown-editor__button markdown-editor__button--discard"
                      onClick={handleDiscard}
                      title={intl.formatMessage({ id: 'editor.discardChanges' })}
                    >
                      <FaTimes className="icon" />
                    </button>
                  </>
                )}
              </div>
            </div>

            <textarea
              className="markdown-editor__textarea"
              value={content}
              onChange={handleContentChange}
              placeholder={intl.formatMessage({ id: 'editor.placeholder' })}
              spellCheck="false"
            />

            <div className="markdown-editor__status">
              <div className="markdown-editor__status-info">
                <span>{getWordCount()} {intl.formatMessage({ id: 'editor.words' })}</span>
                <span>•</span>
                <span>{getCharCount()} {intl.formatMessage({ id: 'editor.characters' })}</span>
                {isDirty && (
                  <>
                    <span>•</span>
                    <span className="markdown-editor__status--dirty">{intl.formatMessage({ id: 'editor.unsaved' })}</span>
                  </>
                )}
              </div>
              <div className="markdown-editor__status-actions">
                <button
                  className="markdown-editor__button markdown-editor__button--import"
                  onClick={handleImport}
                  title={intl.formatMessage({ id: 'editor.importFromJson' })}
                >
                  <FaUpload className="icon" />
                  <span className="button-text">{intl.formatMessage({ id: 'editor.import' })}</span>
                </button>
                <button
                  className="markdown-editor__button markdown-editor__button--export"
                  onClick={handleExport}
                  title={intl.formatMessage({ id: 'editor.exportToJson' })}
                >
                  <FaDownload className="icon" />
                  <span className="button-text">{intl.formatMessage({ id: 'editor.export' })}</span>
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="markdown-editor__empty">
            {intl.formatMessage({ id: 'editor.selectArticle' })}
          </div>
        )}
      </div>
    </Column>
  )
}

export default MarkdownEditor