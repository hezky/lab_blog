// src/utils/github-fetch.js
// Utility for fetching data from GitHub repository
// Does NOT cache data or handle authentication

const GITHUB_CONFIG = {
  owner: 'uzivatel',
  repo: 'repozitar', 
  branch: 'main',
  dataPath: 'data'
}

export const setGitHubConfig = (config) => {
  Object.assign(GITHUB_CONFIG, config)
}

export const getGitHubRawUrl = (filename) => {
  const { owner, repo, branch, dataPath } = GITHUB_CONFIG
  return `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${dataPath}/${filename}`
}

export const fetchArticlesList = async () => {
  try {
    const url = getGitHubRawUrl('articles.json')
    const response = await fetch(url)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    return { success: true, data }
  } catch (error) {
    console.error('Failed to fetch articles list:', error)
    return { success: false, error: error.message }
  }
}

export const fetchArticleContent = async (filename) => {
  try {
    const url = getGitHubRawUrl(filename)
    const response = await fetch(url)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    return { success: true, data }
  } catch (error) {
    console.error('Failed to fetch article content:', error)
    return { success: false, error: error.message }
  }
}