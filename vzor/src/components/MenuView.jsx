// src/components/MenuView.jsx
// Fixed menu component with icon buttons for toggling column visibility
// Does NOT handle actual column state management

import React from 'react'
import { FaFileAlt, FaBook, FaEdit, FaComments, FaTags, FaEye, FaEyeSlash } from 'react-icons/fa'
import { useIntl, FormattedMessage } from 'react-intl'
import { useLocale } from '../contexts/IntlProvider'
import './MenuView.less'

// Flag components as inline SVGs for better performance
const CzechFlag = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 16" className="flag-icon">
    <rect width="24" height="8" fill="#ffffff"/>
    <rect y="8" width="24" height="8" fill="#d7141a"/>
    <polygon points="0,0 12,8 0,16" fill="#11457e"/>
  </svg>
)

const EnglishFlag = ({ size = 24 }) => (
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

const MenuView = ({ columnStates, onColumnToggle, eyeState, setEyeState }) => {
  const intl = useIntl()
  const { locale, toggleLocale, getOppositeLocale } = useLocale()

  const menuItems = [
    {
      id: "articleList",
      icon: FaFileAlt,
      labelId: 'menu.articleList',
      isOpen: columnStates.articleList,
    },
    {
      id: "markdownEditor",
      icon: FaEdit,
      labelId: 'menu.editor',
      isOpen: columnStates.markdownEditor,
      hideWhenEyeOff: true,
    },
    {
      id: "articleView",
      icon: FaBook,
      labelId: 'menu.articleView',
      isOpen: columnStates.articleView,
    },
    {
      id: "thoughts",
      icon: FaComments,
      labelId: 'menu.thoughts',
      isOpen: columnStates.thoughts,
      hideWhenEyeOff: true,
    },
    {
      id: "thoughtMetadata",
      icon: FaTags,
      labelId: 'menu.metadata',
      isOpen: columnStates.thoughtMetadata,
      hideWhenEyeOff: true,
    },
  ];
  
  // Filtrovat položky menu podle stavu oka
  const visibleMenuItems = eyeState 
    ? menuItems 
    : menuItems.filter(item => !item.hideWhenEyeOff);

  return (
    <div className="menu-view">
      <div className="menu-view__header">
        <button
          className={`menu-view__eye-button ${eyeState ? 'menu-view__eye-button--active' : ''}`}
          onClick={() => setEyeState(!eyeState)}
          title={intl.formatMessage({ id: 'menu.eyeMode' })}
        >
          {eyeState ? <FaEye className="icon" /> : <FaEyeSlash className="icon" />}
        </button>
      </div>
      
      <div className="menu-view__items">
        {visibleMenuItems.map(item => (
        <button
          key={item.id}
          className={`menu-view__item ${
            item.isOpen ? 'menu-view__item--active' : ''
          }`}
          onClick={() => onColumnToggle(item.id)}
          title={intl.formatMessage({ id: item.labelId })}
        >
          <item.icon className="icon" />
        </button>
      ))}
      </div>
      
      <div className="menu-view__language">
        <button
          className="menu-view__language-button"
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
          {locale === 'cs' ? <CzechFlag size={20} /> : <EnglishFlag size={20} />}
        </button>
      </div>
    </div>
  )
}

export default MenuView