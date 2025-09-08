# User Guide - Lab Blog

## Table of Contents

1. [Introduction](#introduction)
2. [Getting Started](#getting-started)
3. [Language Support](#language-support)
4. [Application Interface](#application-interface)
5. [Reading Articles](#reading-articles)
6. [Eye Mode - Switching Modes](#eye-mode---switching-modes)
7. [Creating and Editing Articles](#creating-and-editing-articles)
8. [Multilingual Articles](#multilingual-articles)
9. [Managing Thoughts](#managing-thoughts)
10. [Search and Navigation](#search-and-navigation)
11. [Import and Export Articles](#import-and-export-articles)
12. [Mobile Version](#mobile-version)
13. [Responsive Design for Different Screens](#responsive-design-for-different-screens)
14. [Keyboard Shortcuts](#keyboard-shortcuts)
15. [Troubleshooting](#troubleshooting)

## Introduction

Lab Blog is a modern multilingual application for reading and creating blog articles with full support for Czech and English languages. The application offers a unique "Eye mode" that allows switching between a clean reading environment and a full-featured editing interface with advanced features for managing multilingual content.

### Main Features

- 🌍 **Multilingual** - full support for Czech and English
- 📖 **Reading articles** with Markdown formatting support in both languages
- ✍️ **Editor with live preview** for easy content creation
- 👁️ **Eye mode** for switching between reading and editing (default: off)
- 🔄 **Smart translation** - automatic display of available language versions
- 💭 **Thought management** - notes and ideas for articles
- 🔍 **Real-time search** with support for both languages
- 📱 **Responsive design** for all devices
- 💾 **Advanced Export/Import** with multilingual content support
- 📄 **Pagination** - clear navigation between articles

## Getting Started

### Starting the Application

1. Open the application in a web browser
2. The application automatically loads the article list
3. Detects your browser language (Czech → Czech, others → English)
4. The first article is displayed on the right side of the screen
5. Eye mode is off by default for a clean reading environment

### Basic Orientation

The application has up to 5 columns (from left to right):
1. **Article List** - navigation between articles with pagination support
2. **Menu** - control center with language switcher
3. **Editor** - creating and editing articles (hidden in basic mode)
4. **Article View** - reading the selected article in the current language
5. **Thoughts and Metadata** - notes on articles (hidden in basic mode)

## Language Support

Lab Blog fully supports bilingualism with Czech and English environments.

### Language Switching

1. **Flag switcher** at the bottom of the central menu
2. Always shows the current language (🇨🇿 Czech flag or 🇬🇧 English)
3. Click to switch to the other language
4. Preference is automatically saved to browser memory

### Automatic Detection

- On first visit, detects your browser language
- Czech settings → Czech
- All other settings → English
- On subsequent visits, restores your preference

### Content Display

**In Czech:**
- Displays original Czech article texts
- Menu and interface in Czech

**In English:**
- Displays English translations of articles (if available)
- For untranslated articles, displays "Translation not available"
- Menu and interface in English

## Application Interface

### Article List (left column)

- **Header**: Search field and new article button (+)
- **List**: Articles sorted by newest with language support
- **Pagination**: 20 articles per page with smart navigation (1...3 4 5...10)
- **Counter**: Shows number of found articles
- **Visual indicators**: 
  - 🆕 New articles (within 3 days)
  - 📄 Standard articles
  - 🌍 Multilingual articles with available translations

### Central Menu

The menu contains application controls:
- **👁️ Eye button**: Switches between reading and editing mode
- **Column icons**: Show/hide individual parts of the application
  - 📋 Article list
  - ✏️ Editor (only in Eye mode)
  - 📖 Article view
  - 💭 Thoughts (only in Eye mode)
  - 🏷️ Metadata (only in Eye mode)
- **🌍 Language switcher**: Flag of current language at the bottom

## Reading Articles

### Selecting an Article

1. Click on an article in the list on the left
2. The article is displayed in the current language on the right
3. If translation doesn't exist, a notification is displayed
4. You can scroll to read longer content

### Multilingual Content

- **Czech articles**: Display original content
- **English articles**: Display translation (if available)
- **Untranslated articles**: Display "Translation not available"
- **Automatic switching**: Content automatically updates when language changes

### Article Formatting

Articles support full Markdown formatting in both languages:
- **Headers** of various levels
- **Bold** and *italic* text
- Lists (bulleted and numbered)
- `Code` and code blocks
- Images and links
- Tables
- Quotes

## Eye Mode - Switching Modes

Eye mode is a key application feature for switching between reading and editing.

### Reading Mode (👁️ off - default)

- **Minimalist interface** with only list and article
- **Ideal for focused reading**
- Hidden editing tools
- **Automatically saves**: Your preference is remembered

### Editing Mode (👁️ on)

- **Full access** to all features
- Editor, thought management and metadata are displayed
- Ability to create and edit content
- Multilingual editing support

### Mode Switching

1. Click the eye icon in the central menu
2. Interface automatically adjusts
3. **State is automatically saved** to browser memory
4. Your preference is restored on next visit

## Creating and Editing Articles

### Creating a New Article

1. Activate Eye mode (turn on the eye)
2. Click the **+** button in the article list
3. Fill in basic information in the editor
4. Start writing content in the editor

### Editor Features

#### Basic Editing
- **Live preview**: Changes are immediately displayed on the right
- **Word counter**: Tracks article length
- **Change indicator**: Alerts to unsaved changes
- **Multilingual support**: Editor supports various character sets

#### Inserting Images

**Method 1: From URL**
1. Click the "Image from URL" button
2. Insert the image address
3. Add description (alt text)
4. Image is inserted into text

**Method 2: From Computer**
1. Click "Upload Image"
2. Select a file from your computer
3. Or drag an image directly into the editor

### Saving Article

1. Click the **"Save as Draft"** button
2. Article is saved to browser local storage
3. For permanent storage, use **Export**

## Multilingual Articles

Lab Blog supports complete multilingual article creation.

### Multilingual Article Structure

Each article can have:
- **title**: Czech title
- **title.en**: English title
- **description**: Czech description
- **description.en**: English description
- **markdown**: Czech content
- **markdown.en**: English content

### Display by Language

- **In Czech**: Original attributes are displayed (`title`, `description`, `markdown`)
- **In English**: English versions are displayed (`title.en`, `description.en`, `markdown.en`)
- **Fallback**: If English version doesn't exist, "Translation not available" is displayed

### Translation Indicators

In the article list you can recognize:
- **Articles with translation**: Display correct content in both languages
- **Articles without translation**: Display notification in secondary language
- **Original Czech articles**: Always available in Czech

## Managing Thoughts

### What are Thoughts?

Thoughts are notes and ideas linked to specific articles. They serve for:
- Recording ideas while reading
- Planning article edits
- Tracking content-related tasks
- **Multilingual notes**: Work in all languages

### Adding a Thought

1. Activate Eye mode
2. Select an article
3. Type text in the thoughts panel
4. Press Enter or click "Add"

### Managing Thoughts

- **Priorities**: High 🔴, Medium 🟡, Low 🟢
- **Editing**: Click on a thought to edit
- **Deletion**: Use the X next to the thought
- **Metadata**: Click for detailed settings
- **Language independence**: Thoughts are displayed in all languages

### Metadata Editor

For each thought you can set:
- **Priority**: Radio buttons for selection
- **Tags**: Flexible tagging system
- **Author**: Who created the thought
- **Notes**: Extended information

## Search and Navigation

### Searching Articles

1. Use the search field in the article list
2. Start typing - results appear immediately
3. **Multilingual search**: Searches titles and descriptions in current language
4. Results automatically update when switching languages

### Smart Pagination

- **20 articles per page** for optimal performance
- **Smart numbering**: Shows 1...3 4 5...10 instead of all numbers
- **Navigation buttons**: Previous/Next with chevron icons
- **Result counter**: Shows "Page X of Y" and total count
- **Automatic reset**: Returns to first page when searching

### Sorting

Articles are automatically sorted by creation date (newest first) in all languages.

## Import and Export Articles

### Advanced Article Export (2 steps)

Lab Blog offers advanced two-step export for multilingual articles:

#### Step 1/2: Basic Information
1. Open article in editor
2. Click **"Export"**
3. Fill out the form with information:
   - **Article ID**: Unique identifier
   - **Article title in Czech**: Original Czech title
   - **Article title in English**: English translation of title
   - **Article description in Czech**: Original Czech description
   - **Article description in English**: English translation of description
   - **Category**: Article classification
   - **Tags**: Keywords
   - **Author**: Content creator
4. Click **"Next"**

#### Step 2/2: English Translation
1. **Article translation to English**: Large text field for markdown content
2. You can go **"Back"** to edit from step 1
3. Click **"Export"** for final download

### Import Article

1. In the editor click **"Import"**
2. Select JSON file with article
3. **Supports multilingual articles** with `.en` attributes
4. Content loads into editor
5. Review and edit if needed
6. Save the article

### Export Format

Exported files contain:
```json
{
  "id": "article-id",
  "title": "Czech title",
  "title.en": "English Title",
  "description": "Czech description",
  "description.en": "English description",
  "markdown": "Czech content...",
  "markdown.en": "English content...",
  "date": "2025-07-22",
  "tags": ["tag1", "tag2"],
  "category": "framework",
  "metadata": {
    "author": "Author",
    "readingTime": "5 min"
  }
}
```

## Mobile Version

### Responsive Behavior

On mobile devices:
- Always shows only one column
- Menu overlays content
- **Language switcher** remains available
- Touch-optimized controls

### Column Switching

1. Open central menu
2. Click the icon of desired column
3. Previous column automatically hides
4. **Language switching** works the same as on desktop

### Mobile Tips

- Use landscape mode for better editing
- **Language switcher** is always available in menu
- Use gestures for scrolling
- Eye mode works the same as on desktop

## Responsive Design for Different Screens

Lab Blog automatically adapts to different screen sizes for optimal reading and working experience.

### Screens smaller than 1500px

- **Automatic hiding of images in article previews**
- Articles in list show only text (title, description, date, tags)
- Space saving for better readability on smaller monitors
- Full search and navigation functionality preserved

### Screens smaller than 1300px

When screen width is below 1300px, **special compact mode** is activated:

#### Automatic Changes
- **Eye mode automatically turns off** for cleaner interface
- **Central menu disappears** - no need to switch columns
- **New article button (+) is hidden** - focus on reading

#### Slide-out Panel with Article List
- **Article list moves to slide-out panel from left**
- **Menu tab** (☰) appears in top left:
  - Attached to left edge of screen
  - Rounded only on right side
  - Dark gray color for subtlety
- **Click the tab** to open article list
- **After selecting article** panel automatically closes

#### Language Switching in Compact Mode
- **Language switching flag** displays in article list panel
- Located top right above "Article List" title
- Same functionality as in full mode

#### Advantages of Compact Mode
- **Maximum reading space** - article takes full screen
- **Quick access to list** - one click away
- **Preserved multilingualism** - easy switching between Czech and English
- **Ideal for tablets and small notebooks**

## Keyboard Shortcuts

### In Editor

- **Ctrl/Cmd + S**: Save as draft
- **Ctrl/Cmd + Enter**: Quick save
- **Tab**: Indent text
- **Shift + Tab**: Unindent

### When Managing Thoughts

- **Enter**: Add new thought
- **Esc**: Cancel editing

### Language Shortcuts

- **Alt + L**: Quick language switch (if supported by browser)

## Troubleshooting

### Article Won't Load

1. Check internet connection
2. Refresh page (F5)
3. **Try switching language** - problem might be with only one language version
4. Clear browser cache
5. Try different browser

### Language Issues

**Article doesn't show translation:**
- Check if article has English version
- Look for "Translation not available" message
- Switch back to Czech to see original

**Interface in wrong language:**
- Click flag in central menu
- Check browser settings
- Clear localStorage (`lab-blog-language`)

### Lost Changes

- Editor automatically saves drafts
- Check browser local storage
- Use regular export for backup
- **Multilingual articles**: Check both languages

### Export Issues

**Two-step export not working:**
1. Check that required fields in step 1 are filled
2. JavaScript must be enabled
3. Try refreshing page

**Missing English attributes in export:**
- English fields are exported only if filled
- Empty fields are not included in JSON

### Image Issues

- Verify image URL is accessible
- Check format (supported: JPG, PNG, GIF, WebP)
- For local images verify size (max 5MB)

### Editor Not Working Properly

1. Check that Eye mode is enabled
2. Verify JavaScript is enabled
3. Update browser to latest version
4. **Try switching language** - sometimes helps refresh context

### Pagination Not Working

- Refresh page
- Clear search query
- Check internet connection

### Support Contact

If problem persists:
- Record error message
- **Specify in which language the problem occurred**
- Describe steps leading to problem
- **Try to reproduce problem in both languages**
- Contact technical support

---

## Conclusion

Lab Blog is designed for simple and pleasant writing and reading of multilingual articles. Full support for Czech and English enables creation of globally accessible content. Experiment with various features, including advanced export and language switching, and find your ideal workflow.

We wish you pleasant writing in both languages! 🌍✍️