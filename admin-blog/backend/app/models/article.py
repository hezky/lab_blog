# admin-blog/backend/app/models/article.py
# Data models for article management
# Does NOT handle user authentication or file uploads

from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime

class ArticleBase(BaseModel):
    title: str
    title_en: Optional[str] = None
    description: str
    description_en: Optional[str] = None
    markdown: Optional[str] = None
    markdown_en: Optional[str] = None
    tags: List[str] = []
    tags_en: Optional[List[str]] = None
    category: str
    category_en: Optional[str] = None
    metadata: Dict[str, Any] = {}

class ArticleCreate(ArticleBase):
    pass

class ArticleUpdate(BaseModel):
    title: Optional[str] = None
    title_en: Optional[str] = None
    description: Optional[str] = None
    description_en: Optional[str] = None
    markdown: Optional[str] = None
    markdown_en: Optional[str] = None
    tags: Optional[List[str]] = None
    tags_en: Optional[List[str]] = None
    category: Optional[str] = None
    category_en: Optional[str] = None
    metadata: Optional[Dict[str, Any]] = None

class Article(ArticleBase):
    id: str
    date: str
    filename: str

    class Config:
        from_attributes = True