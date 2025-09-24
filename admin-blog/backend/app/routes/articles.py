# admin-blog/backend/app/routes/articles.py
# API routes for article CRUD operations
# Does NOT handle authentication or file uploads

from fastapi import APIRouter, HTTPException
from typing import List
import json
import os
import shutil
from datetime import datetime
import time

from ..models.article import Article, ArticleCreate, ArticleUpdate

router = APIRouter(prefix="/api/articles", tags=["articles"])

# Load config
config_path = os.path.join(os.path.dirname(__file__), "../../../config.json")
with open(config_path, "r") as f:
    config = json.load(f)

MINI_BLOG_PATH = os.path.join(os.path.dirname(__file__), "../../../", config["miniBlogPath"])
MINI_BLOG_DATA_PATH = os.path.join(os.path.dirname(__file__), "../../../", config["miniBlogDataPath"])
ADMIN_DATA_PATH = os.path.join(os.path.dirname(__file__), "../../../", config["adminDataPath"])

def generate_article_id():
    """Generate unique article ID based on timestamp"""
    return f"article-{int(time.time() * 1000)}"

def get_current_date():
    """Get current date in YYYY-MM-DD format"""
    return datetime.now().strftime("%Y-%m-%d")

def normalize_article_data(article_data):
    """Normalize article data to match our model structure"""
    normalized = article_data.copy()

    # Map dot notation to underscore notation
    if "title.en" in normalized:
        normalized["title_en"] = normalized.pop("title.en")
    if "description.en" in normalized:
        normalized["description_en"] = normalized.pop("description.en")
    if "tags.en" in normalized:
        normalized["tags_en"] = normalized.pop("tags.en")
    if "category.en" in normalized:
        normalized["category_en"] = normalized.pop("category.en")
    if "markdown.en" in normalized:
        normalized["markdown_en"] = normalized.pop("markdown.en")

    # Ensure all required fields have defaults
    if "markdown" not in normalized:
        normalized["markdown"] = None
    if "markdown_en" not in normalized:
        normalized["markdown_en"] = None
    if "title_en" not in normalized:
        normalized["title_en"] = None
    if "description_en" not in normalized:
        normalized["description_en"] = None
    if "tags_en" not in normalized:
        normalized["tags_en"] = None
    if "category_en" not in normalized:
        normalized["category_en"] = None
    if "filename" not in normalized and "id" in normalized:
        normalized["filename"] = f"articles/{normalized['id']}.json"

    return normalized

def denormalize_article_data(article_data):
    """Transform article data from underscore notation back to dot notation for storage"""
    denormalized = article_data.copy()

    # Map underscore notation back to dot notation
    if "title_en" in denormalized:
        denormalized["title.en"] = denormalized.pop("title_en")
    if "description_en" in denormalized:
        denormalized["description.en"] = denormalized.pop("description_en")
    if "tags_en" in denormalized:
        denormalized["tags.en"] = denormalized.pop("tags_en")
    if "category_en" in denormalized:
        denormalized["category.en"] = denormalized.pop("category_en")
    if "markdown_en" in denormalized:
        denormalized["markdown.en"] = denormalized.pop("markdown_en")

    return denormalized

@router.get("/sync", summary="Synchronize data from mini-blog")
async def sync_data():
    """Synchronize articles from mini-blog to admin-blog"""
    try:
        # Remove existing admin data
        if os.path.exists(ADMIN_DATA_PATH):
            shutil.rmtree(ADMIN_DATA_PATH)

        # Copy data from mini-blog
        shutil.copytree(MINI_BLOG_PATH, ADMIN_DATA_PATH)

        return {"message": "Data synchronized successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Synchronization failed: {str(e)}")

@router.get("/", response_model=List[Article], summary="Get all articles")
async def get_articles():
    """Get list of all articles"""
    try:
        articles_file = os.path.join(ADMIN_DATA_PATH, "articles.json")
        if not os.path.exists(articles_file):
            return []

        with open(articles_file, "r", encoding="utf-8") as f:
            articles_data = json.load(f)

        return [Article(**normalize_article_data(article)) for article in articles_data]
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to load articles: {str(e)}")

@router.get("/{article_id}", response_model=Article, summary="Get article by ID")
async def get_article(article_id: str):
    """Get specific article by ID"""
    try:
        article_file = os.path.join(ADMIN_DATA_PATH, "articles", f"{article_id}.json")
        if not os.path.exists(article_file):
            raise HTTPException(status_code=404, detail="Article not found")

        with open(article_file, "r", encoding="utf-8") as f:
            article_data = json.load(f)

        return Article(**normalize_article_data(article_data))
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to load article: {str(e)}")

@router.post("/", response_model=Article, summary="Create new article")
async def create_article(article_data: ArticleCreate):
    """Create a new article"""
    try:
        # Generate ID and filename
        article_id = generate_article_id()
        filename = f"articles/{article_id}.json"

        # Create article object with denormalized data for storage
        article_data_dict = article_data.dict()
        article_data_dict.update({
            "id": article_id,
            "date": get_current_date(),
            "filename": filename
        })

        # Transform underscore notation back to dot notation for storage
        denormalized_data = denormalize_article_data(article_data_dict)

        # Ensure articles directory exists
        articles_dir = os.path.join(ADMIN_DATA_PATH, "articles")
        os.makedirs(articles_dir, exist_ok=True)

        # Save individual article file
        article_file = os.path.join(ADMIN_DATA_PATH, "articles", f"{article_id}.json")
        with open(article_file, "w", encoding="utf-8") as f:
            json.dump(denormalized_data, f, ensure_ascii=False, indent=2)

        # Create normalized article object for response
        article = Article(**normalize_article_data(denormalized_data))

        # Update articles.json
        await update_articles_index()

        return article
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to create article: {str(e)}")

@router.put("/{article_id}", response_model=Article, summary="Update article")
async def update_article(article_id: str, article_data: ArticleUpdate):
    """Update existing article"""
    try:
        article_file = os.path.join(ADMIN_DATA_PATH, "articles", f"{article_id}.json")
        if not os.path.exists(article_file):
            raise HTTPException(status_code=404, detail="Article not found")

        # Load existing article
        with open(article_file, "r", encoding="utf-8") as f:
            existing_data = json.load(f)

        # Update with new data
        update_data = article_data.dict(exclude_unset=True)
        # Transform underscore notation back to dot notation for storage
        denormalized_data = denormalize_article_data(update_data)
        for key, value in denormalized_data.items():
            existing_data[key] = value

        # Save updated article
        with open(article_file, "w", encoding="utf-8") as f:
            json.dump(existing_data, f, ensure_ascii=False, indent=2)

        # Update articles.json
        await update_articles_index()

        return Article(**normalize_article_data(existing_data))
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to update article: {str(e)}")

@router.delete("/{article_id}", summary="Delete article")
async def delete_article(article_id: str):
    """Delete article by ID"""
    try:
        article_file = os.path.join(ADMIN_DATA_PATH, "articles", f"{article_id}.json")
        if not os.path.exists(article_file):
            raise HTTPException(status_code=404, detail="Article not found")

        # Delete article file
        os.remove(article_file)

        # Update articles.json
        await update_articles_index()

        return {"message": "Article deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to delete article: {str(e)}")

async def update_articles_index():
    """Update the main articles.json index file"""
    try:
        articles_dir = os.path.join(ADMIN_DATA_PATH, "articles")
        if not os.path.exists(articles_dir):
            return

        articles = []
        for filename in os.listdir(articles_dir):
            if filename.endswith(".json"):
                article_file = os.path.join(articles_dir, filename)
                with open(article_file, "r", encoding="utf-8") as f:
                    article_data = json.load(f)

                # Create index entry with required fields only
                index_entry = {
                    "id": article_data["id"],
                    "title": article_data["title"],
                    "date": article_data["date"],
                    "filename": article_data.get("filename", f"articles/{article_data['id']}.json"),
                    "description": article_data["description"],
                    "tags": article_data["tags"],
                    "category": article_data["category"],
                    "metadata": article_data.get("metadata", {})
                }

                # Add localized versions if they exist
                if "title.en" in article_data:
                    index_entry["title.en"] = article_data["title.en"]
                if "description.en" in article_data:
                    index_entry["description.en"] = article_data["description.en"]
                if "tags.en" in article_data:
                    index_entry["tags.en"] = article_data["tags.en"]
                if "category.en" in article_data:
                    index_entry["category.en"] = article_data["category.en"]

                articles.append(index_entry)

        # Sort by date (newest first)
        articles.sort(key=lambda x: x["date"], reverse=True)

        # Save articles.json
        articles_file = os.path.join(ADMIN_DATA_PATH, "articles.json")
        with open(articles_file, "w", encoding="utf-8") as f:
            json.dump(articles, f, ensure_ascii=False, indent=2)
    except Exception as e:
        print(f"Failed to update articles index: {str(e)}")