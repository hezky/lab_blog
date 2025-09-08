// src/components/Column.jsx
// Base column component for consistent layout
// Does NOT handle specific column content

import React from 'react'

const Column = ({ 
  isOpen, 
  onToggle, 
  title, 
  icon: Icon, 
  children, 
  className = '',
  isMobile = false,
  headerExtra = null
}) => {
  const columnClass = `column ${isOpen ? 'column--open' : 'column--closed'} ${className} ${
    isMobile && isOpen ? 'column--mobile-open' : ''
  }`

  return (
    <div className={columnClass}>
      <div className={`column__header ${isOpen ? 'column__header--centered' : ''}`}>
        <div className="column__header-main" onClick={onToggle}>
          <Icon className="column__icon icon" />
          <span className="column__title">{title}</span>
        </div>
        {headerExtra && (
          <div className="column__header-extra">
            {headerExtra}
          </div>
        )}
      </div>
      {isOpen && (
        <div className="column__content">
          {children}
        </div>
      )}
    </div>
  )
}

export default Column