#!/usr/bin/env node

// scripts/generate-article-list.js
// Generuje seznam článků z adresáře data/articles/
// Spouští se přes: npm run sync-articles

const fs = require('fs');
const path = require('path');

const ARTICLES_DIR = path.join(__dirname, '..', 'public', 'data', 'articles');
const OUTPUT_FILE = path.join(__dirname, '..', 'public', 'data', 'articles.json');

function generateArticlesList() {
  console.log('🔄 Generuji seznam článků...');
  
  try {
    // Zkontrolovat, zda existuje adresář s články
    if (!fs.existsSync(ARTICLES_DIR)) {
      console.error('❌ Adresář s články neexistuje:', ARTICLES_DIR);
      process.exit(1);
    }

    // Načíst všechny JSON soubory z adresáře articles
    const files = fs.readdirSync(ARTICLES_DIR)
      .filter(file => file.endsWith('.json'))
      .sort();

    if (files.length === 0) {
      console.log('⚠️ Nebyli nalezeny žádné články');
      return;
    }

    console.log(`📄 Nalezeno ${files.length} článků:`, files.join(', '));

    const articles = [];

    // Zpracovat každý článek
    for (const file of files) {
      const filePath = path.join(ARTICLES_DIR, file);
      
      try {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        const articleData = JSON.parse(fileContent);

        // Ověřit, že článek má potřebné atributy
        if (!articleData.id || !articleData.title || !articleData.markdown) {
          console.warn(`⚠️ Článek ${file} nemá všechny povinné atributy (id, title, markdown)`);
          continue;
        }

        // Vytvořit záznam pro seznam článků (bez markdown obsahu)
        const listItem = {
          id: articleData.id,
          title: articleData.title,
          date: articleData.date || new Date().toISOString().split('T')[0],
          filename: `articles/${file}`,
          description: articleData.description || '',
          tags: articleData.tags || [],
          category: articleData.category || 'general',
          metadata: {
            readingTime: articleData.metadata?.readingTime || calculateReadingTime(articleData.markdown)
          }
        };

        // Přidat anglické atributy pokud existují, jinak fallback hlášku
        if (articleData['title.en']) {
          listItem['title.en'] = articleData['title.en'];
        } else {
          listItem['title.en'] = 'Translation not available';
        }

        if (articleData['description.en']) {
          listItem['description.en'] = articleData['description.en'];
        } else {
          listItem['description.en'] = 'Translation not available';
        }

        articles.push(listItem);
        console.log(`✅ Zpracován článek: ${articleData.title}`);

      } catch (error) {
        console.error(`❌ Chyba při zpracování souboru ${file}:`, error.message);
        continue;
      }
    }

    // Seřadit podle data (nejnovější první)
    articles.sort((a, b) => new Date(b.date) - new Date(a.date));

    // Uložit seznam článků
    const articlesJson = JSON.stringify(articles, null, 2);
    fs.writeFileSync(OUTPUT_FILE, articlesJson, 'utf8');

    console.log(`🎉 Seznam článků byl úspěšně vygenerován!`);
    console.log(`📁 Výstupní soubor: ${OUTPUT_FILE}`);
    console.log(`📊 Celkem článků: ${articles.length}`);

  } catch (error) {
    console.error('❌ Chyba při generování seznamu článků:', error.message);
    process.exit(1);
  }
}

// Pomocná funkce pro výpočet času čtení
function calculateReadingTime(markdown) {
  if (!markdown) return '0 min';
  
  // Odstranit markdown syntaxi a spočítat slova
  const cleanText = markdown
    .replace(/```[\s\S]*?```/g, '') // Odstranit code bloky
    .replace(/`[^`]*`/g, '') // Odstranit inline kód
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // Odkazy -> jen text
    .replace(/[#*_~`]/g, '') // Markdown znaky
    .replace(/\s+/g, ' ') // Normalizovat mezery
    .trim();
  
  const wordCount = cleanText.split(/\s+/).filter(word => word.length > 0).length;
  const readingTime = Math.ceil(wordCount / 200); // 200 slov za minutu
  
  return `${readingTime} min`;
}

// Spustit skript
if (require.main === module) {
  generateArticlesList();
}

module.exports = { generateArticlesList };