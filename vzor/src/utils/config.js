// src/utils/config.js
// Application configuration
// Does NOT contain sensitive data

export const getBasePath = () => {
  // In production, use the base path from vite config
  // In development, use the dev server path
  return import.meta.env.BASE_URL || '/'
}

export const getDataPath = (filename) => {
  const base = getBasePath()
  // Remove double slashes if base ends with /
  const cleanBase = base.endsWith('/') ? base : `${base}/`
  return `${cleanBase}data/${filename}`
}