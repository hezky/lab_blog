// src/utils/category-images.js
// Category theme images using consistent icon set
// Does NOT handle image loading or external assets

export const getCategoryImage = (category) => {
  const categoryImages = {
    framework: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" fill="none">
      <rect width="400" height="300" fill="#1a1f2e"/>
      <rect x="50" y="50" width="100" height="100" rx="12" fill="#3b82f6" opacity="0.2"/>
      <rect x="150" y="100" width="100" height="100" rx="12" fill="#3b82f6" opacity="0.3"/>
      <rect x="250" y="150" width="100" height="100" rx="12" fill="#3b82f6" opacity="0.4"/>
      <path d="M100 100L200 150L300 200" stroke="#3b82f6" stroke-width="3" stroke-dasharray="5 5"/>
      <circle cx="100" cy="100" r="8" fill="#60a5fa"/>
      <circle cx="200" cy="150" r="8" fill="#60a5fa"/>
      <circle cx="300" cy="200" r="8" fill="#60a5fa"/>
      <text x="200" y="270" text-anchor="middle" fill="#60a5fa" font-family="Arial" font-size="20" font-weight="bold">FRAMEWORK</text>
    </svg>`,
    
    styling: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" fill="none">
      <rect width="400" height="300" fill="#1f1a2e"/>
      <rect x="80" y="60" width="240" height="180" rx="12" fill="#ec4899" opacity="0.1"/>
      <rect x="100" y="80" width="200" height="40" rx="8" fill="#ec4899" opacity="0.3"/>
      <rect x="100" y="130" width="150" height="40" rx="8" fill="#f472b6" opacity="0.3"/>
      <rect x="100" y="180" width="180" height="40" rx="8" fill="#f9a8d4" opacity="0.3"/>
      <circle cx="320" cy="100" r="30" fill="#ec4899" opacity="0.2"/>
      <path d="M305 100 L320 85 L335 100 L320 115 Z" fill="#f472b6"/>
      <text x="200" y="270" text-anchor="middle" fill="#f472b6" font-family="Arial" font-size="20" font-weight="bold">STYLING</text>
    </svg>`,
    
    javascript: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" fill="none">
      <rect width="400" height="300" fill="#1a1f1a"/>
      <rect x="100" y="50" width="200" height="200" rx="20" fill="#eab308" opacity="0.2"/>
      <text x="200" y="140" text-anchor="middle" fill="#fbbf24" font-family="Courier" font-size="60" font-weight="bold">JS</text>
      <path d="M120 180 Q150 160 180 180 T240 180 T280 180" stroke="#fbbf24" stroke-width="3" fill="none"/>
      <circle cx="150" cy="90" r="5" fill="#fde047"/>
      <circle cx="200" cy="80" r="5" fill="#fde047"/>
      <circle cx="250" cy="90" r="5" fill="#fde047"/>
      <text x="200" y="270" text-anchor="middle" fill="#fbbf24" font-family="Arial" font-size="20" font-weight="bold">JAVASCRIPT</text>
    </svg>`,
    
    tools: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" fill="none">
      <rect width="400" height="300" fill="#1a2e1f"/>
      <g transform="translate(200,150)">
        <rect x="-60" y="-60" width="120" height="120" rx="12" fill="#10b981" opacity="0.2" transform="rotate(45)"/>
        <rect x="-40" y="-40" width="80" height="80" rx="8" fill="#34d399" opacity="0.3" transform="rotate(45)"/>
        <rect x="-20" y="-20" width="40" height="40" rx="4" fill="#6ee7b7" opacity="0.4" transform="rotate(45)"/>
      </g>
      <path d="M140 100 L160 120 M240 100 L260 120 M140 180 L160 200 M240 180 L260 200" stroke="#34d399" stroke-width="3" stroke-linecap="round"/>
      <text x="200" y="270" text-anchor="middle" fill="#34d399" font-family="Arial" font-size="20" font-weight="bold">TOOLS</text>
    </svg>`,
    
    demo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" fill="none">
      <rect width="400" height="300" fill="#1f1a2e"/>
      <circle cx="200" cy="130" r="80" fill="#8b5cf6" opacity="0.2"/>
      <circle cx="200" cy="130" r="60" fill="#a78bfa" opacity="0.3"/>
      <circle cx="200" cy="130" r="40" fill="#c4b5fd" opacity="0.4"/>
      <rect x="180" y="110" width="40" height="40" rx="8" fill="#e9d5ff"/>
      <path d="M190 130 L205 140 L195 125" fill="#8b5cf6"/>
      <text x="200" y="270" text-anchor="middle" fill="#a78bfa" font-family="Arial" font-size="20" font-weight="bold">DEMO</text>
    </svg>`,
    
    media: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" fill="none">
      <rect width="400" height="300" fill="#2e1a1a"/>
      <rect x="80" y="60" width="240" height="160" rx="12" fill="#ef4444" opacity="0.2"/>
      <rect x="100" y="80" width="200" height="120" rx="8" fill="#000" opacity="0.5"/>
      <circle cx="200" cy="140" r="30" fill="#f87171" opacity="0.8"/>
      <path d="M185 140 L185 125 L215 140 L185 155 Z" fill="#fca5a5"/>
      <rect x="120" y="100" width="5" height="5" fill="#fbbf24"/>
      <rect x="275" y="100" width="5" height="5" fill="#fbbf24"/>
      <rect x="120" y="175" width="5" height="5" fill="#fbbf24"/>
      <rect x="275" y="175" width="5" height="5" fill="#fbbf24"/>
      <text x="200" y="270" text-anchor="middle" fill="#f87171" font-family="Arial" font-size="20" font-weight="bold">MEDIA</text>
    </svg>`,
    
    default: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" fill="none">
      <rect width="400" height="300" fill="#1a1a1a"/>
      <rect x="100" y="50" width="200" height="200" rx="12" fill="#6b7280" opacity="0.2"/>
      <circle cx="200" cy="150" r="50" fill="#9ca3af" opacity="0.3"/>
      <rect x="175" y="125" width="50" height="50" rx="8" fill="#d1d5db" opacity="0.5"/>
      <text x="200" y="270" text-anchor="middle" fill="#9ca3af" font-family="Arial" font-size="20" font-weight="bold">ARTICLE</text>
    </svg>`
  }
  
  const svgString = categoryImages[category] || categoryImages.default
  return `data:image/svg+xml,${encodeURIComponent(svgString)}`
}

export const categoryColors = {
  framework: '#3b82f6',
  styling: '#ec4899',
  javascript: '#eab308',
  tools: '#10b981',
  demo: '#8b5cf6',
  media: '#ef4444',
  default: '#6b7280'
}