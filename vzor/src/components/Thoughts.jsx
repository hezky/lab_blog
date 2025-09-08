// src/components/Thoughts.jsx
// Column 4: Thoughts/notes list for current article
// Does NOT handle thought persistence to server

import React, { useState } from 'react'
import { FaComments, FaPlus, FaTrash, FaEdit } from 'react-icons/fa'
import Column from './Column'
import { useIntl } from 'react-intl'
import { useLocale } from '../contexts/IntlProvider'
import './Thoughts.less'

const Thoughts = ({ 
  isOpen, 
  onToggle, 
  thoughts, 
  selectedThought, 
  onThoughtSelect, 
  onThoughtAdd, 
  onThoughtDelete,
  isMobile 
}) => {
  const intl = useIntl()
  const { locale } = useLocale()
  const [newThought, setNewThought] = useState('')
  const [isAdding, setIsAdding] = useState(false)

  const handleAddThought = () => {
    if (newThought.trim()) {
      onThoughtAdd({
        content: newThought.trim(),
        tags: [],
        priority: 'medium',
        status: 'active'
      })
      setNewThought('')
      setIsAdding(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleAddThought()
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now - date
    const diffMins = Math.floor(diffMs / 60000)
    
    if (diffMins < 1) return 'právě teď'
    if (diffMins < 60) return `před ${diffMins} min`
    if (diffMins < 1440) return `před ${Math.floor(diffMins / 60)} hod`
    
    return date.toLocaleDateString('cs-CZ', { 
      day: '2-digit', 
      month: '2-digit' 
    })
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'thought__priority--high'
      case 'low': return 'thought__priority--low'
      default: return 'thought__priority--medium'
    }
  }

  return (
    <Column
      key={locale}
      isOpen={isOpen}
      onToggle={onToggle}
      title={intl.formatMessage({ id: 'thoughts.title' })}
      icon={FaComments}
      className="column--thoughts"
      isMobile={isMobile}
    >
      <div className="thoughts">
        <div className="thoughts__header">
          <button
            className="thoughts__add-button"
            onClick={() => setIsAdding(!isAdding)}
            title={intl.formatMessage({ id: 'thoughts.addThought' })}
          >
            <FaPlus className="icon" />
            {intl.formatMessage({ id: 'thoughts.addThought' })}
          </button>
        </div>

        {isAdding && (
          <div className="thoughts__new">
            <textarea
              className="thoughts__new-input"
              placeholder={intl.formatMessage({ id: 'thoughts.placeholder' })}
              value={newThought}
              onChange={(e) => setNewThought(e.target.value)}
              onKeyPress={handleKeyPress}
              autoFocus
            />
            <div className="thoughts__new-actions">
              <button
                className="thoughts__button thoughts__button--save"
                onClick={handleAddThought}
                disabled={!newThought.trim()}
              >
                {intl.formatMessage({ id: 'common.save' })}
              </button>
              <button
                className="thoughts__button thoughts__button--cancel"
                onClick={() => {
                  setIsAdding(false)
                  setNewThought('')
                }}
              >
                {intl.formatMessage({ id: 'common.cancel' })}
              </button>
            </div>
          </div>
        )}

        <div className="thoughts__list">
          {thoughts.length === 0 ? (
            <div className="thoughts__empty">
              {intl.formatMessage({ id: 'thoughts.noThoughts' })}
            </div>
          ) : (
            thoughts.map(thought => (
              <div
                key={thought.id}
                className={`thought ${
                  selectedThought?.id === thought.id ? 'thought--selected' : ''
                }`}
                onClick={() => onThoughtSelect(thought)}
              >
                <div className="thought__content">
                  {thought.content}
                </div>
                <div className="thought__footer">
                  <div className="thought__meta">
                    <span className={`thought__priority ${getPriorityColor(thought.priority)}`}>
                      {thought.priority === 'high' ? '↑' : thought.priority === 'low' ? '↓' : '•'}
                    </span>
                    <span className="thought__date">
                      {formatDate(thought.createdAt)}
                    </span>
                    {thought.tags?.length > 0 && (
                      <span className="thought__tags">
                        {thought.tags.length} {intl.formatMessage({ 
                          id: thought.tags.length > 1 ? 'thoughts.tagsPlural' : 'thoughts.tagsSingle' 
                        })}
                      </span>
                    )}
                  </div>
                  <button
                    className="thought__delete"
                    onClick={(e) => {
                      e.stopPropagation()
                      onThoughtDelete(thought.id)
                    }}
                    title={intl.formatMessage({ id: 'thoughts.deleteThought' })}
                  >
                    <FaTrash className="icon" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </Column>
  )
}

export default Thoughts