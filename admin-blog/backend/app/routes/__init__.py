# admin-blog/backend/app/routes/__init__.py
# Package initialization for routes
# Does NOT contain route implementations

from .articles import router as articles_router

__all__ = ["articles_router"]