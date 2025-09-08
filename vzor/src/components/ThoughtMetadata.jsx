// src/components/ThoughtMetadata.jsx
// Column 5: Metadata editor for selected thought
// Does NOT handle metadata persistence to server

import React, { useState, useEffect } from 'react'
import { FaTags, FaUser, FaCalendar, FaFlag, FaTimes } from 'react-icons/fa'
import Column from './Column'
import { useIntl } from 'react-intl'
import { useLocale } from '../contexts/IntlProvider'
import './ThoughtMetadata.less'

const ThoughtMetadata = ({ isOpen, onToggle, thought, onThoughtUpdate, isMobile }) => {
  const intl = useIntl()
  const { locale } = useLocale()
  const [metadata, setMetadata] = useState({
    tags: [],
    priority: 'medium',
    status: 'active',
    author: '',
    notes: ''
  })
  const [newTag, setNewTag] = useState('')

  useEffect(() => {
    if (thought) {
      setMetadata({
        tags: thought.tags || [],
        priority: thought.priority || 'medium',
        status: thought.status || 'active',
        author: thought.author || '',
        notes: thought.notes || ''
      })
    }
  }, [thought])

  const handleMetadataChange = (field, value) => {
    const updated = { ...metadata, [field]: value }
    setMetadata(updated)
    
    if (thought) {
      onThoughtUpdate({
        ...thought,
        ...updated
      })
    }
  }

  const handleAddTag = () => {
    if (newTag.trim() && !metadata.tags.includes(newTag.trim())) {
      const updatedTags = [...metadata.tags, newTag.trim()]
      handleMetadataChange('tags', updatedTags)
      setNewTag('')
    }
  }

  const handleRemoveTag = (tagToRemove) => {
    const updatedTags = metadata.tags.filter(tag => tag !== tagToRemove)
    handleMetadataChange('tags', updatedTags)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAddTag()
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleString('cs-CZ', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <Column
      key={locale}
      isOpen={isOpen}
      onToggle={onToggle}
      title={intl.formatMessage({ id: 'thoughtMetadata.title' })}
      icon={FaTags}
      className="column--metadata"
      isMobile={isMobile}
    >
      <div className="metadata">
        {thought ? (
          <>
            <div className="metadata__section">
              <h3 className="metadata__label">
                <FaTags className="metadata__icon icon" />
                {intl.formatMessage({ id: 'thoughtMetadata.tags' })}
              </h3>
              <div className="metadata__tags">
                {metadata.tags.map(tag => (
                  <span key={tag} className="metadata__tag">
                    {tag}
                    <button
                      className="metadata__tag-remove"
                      onClick={() => handleRemoveTag(tag)}
                    >
                      <FaTimes className="icon" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="metadata__tag-input">
                <input
                  type="text"
                  placeholder={intl.formatMessage({ id: 'thoughtMetadata.addTag' }) + '...'}
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={handleKeyPress}
                />
                <button
                  className="metadata__tag-add"
                  onClick={handleAddTag}
                  disabled={!newTag.trim()}
                >
                  {intl.formatMessage({ id: 'thoughtMetadata.addTag' })}
                </button>
              </div>
            </div>

            <div className="metadata__section">
              <h3 className="metadata__label">
                <FaFlag className="metadata__icon icon" />
                {intl.formatMessage({ id: 'thoughtMetadata.priority' })}
              </h3>
              <div className="metadata__priority">
                <label className="metadata__radio">
                  <input
                    type="radio"
                    name="priority"
                    value="high"
                    checked={metadata.priority === 'high'}
                    onChange={(e) => handleMetadataChange('priority', e.target.value)}
                  />
                  <span className="metadata__radio-label metadata__radio-label--high">
                    {intl.formatMessage({ id: 'thoughts.priority.high' })}
                  </span>
                </label>
                <label className="metadata__radio">
                  <input
                    type="radio"
                    name="priority"
                    value="medium"
                    checked={metadata.priority === 'medium'}
                    onChange={(e) => handleMetadataChange('priority', e.target.value)}
                  />
                  <span className="metadata__radio-label metadata__radio-label--medium">
                    {intl.formatMessage({ id: 'thoughts.priority.medium' })}
                  </span>
                </label>
                <label className="metadata__radio">
                  <input
                    type="radio"
                    name="priority"
                    value="low"
                    checked={metadata.priority === 'low'}
                    onChange={(e) => handleMetadataChange('priority', e.target.value)}
                  />
                  <span className="metadata__radio-label metadata__radio-label--low">
                    {intl.formatMessage({ id: 'thoughts.priority.low' })}
                  </span>
                </label>
              </div>
            </div>

            <div className="metadata__section">
              <h3 className="metadata__label">
                <FaUser className="metadata__icon icon" />
                {intl.formatMessage({ id: 'thoughtMetadata.author' })}
              </h3>
              <input
                type="text"
                placeholder={intl.formatMessage({ id: 'editor.exportModal.placeholders.author' })}
                value={metadata.author}
                onChange={(e) => handleMetadataChange('author', e.target.value)}
                className="metadata__input"
              />
            </div>

            <div className="metadata__section">
              <h3 className="metadata__label">
                <FaCalendar className="metadata__icon icon" />
                {intl.formatMessage({ id: 'thoughtMetadata.created' })}
              </h3>
              <p className="metadata__date">
                {formatDate(thought.createdAt)}
              </p>
            </div>

            <div className="metadata__section">
              <h3 className="metadata__label">{intl.formatMessage({ id: 'thoughtMetadata.notes' })}</h3>
              <textarea
                placeholder={intl.formatMessage({ id: 'thoughtMetadata.notes' }) + '...'}
                value={metadata.notes}
                onChange={(e) => handleMetadataChange('notes', e.target.value)}
                className="metadata__textarea"
                rows="4"
              />
            </div>
          </>
        ) : (
          <div className="metadata__empty">
            {intl.formatMessage({ id: 'thoughtMetadata.noThought' })}
          </div>
        )}
      </div>
    </Column>
  )
}

export default ThoughtMetadata