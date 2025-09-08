// src/config.js
// Configuration file for GitHub API
// Update these values with your GitHub username and repository

export const config = {
  // GitHub username (e.g., 'octocat')
  GITHUB_USER: 'your-username',
  
  // GitHub repository name (e.g., 'my-blog')
  GITHUB_REPO: 'your-blog-repo',
  
  // Directory containing markdown files in the repository
  ARTICLES_PATH: 'posts',
  
  // Number of articles to show excerpts for on home page
  EXCERPT_COUNT: 10,
  
  // Maximum excerpt length in characters
  EXCERPT_LENGTH: 150
};