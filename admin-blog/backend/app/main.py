# admin-blog/backend/app/main.py
# FastAPI application main entry point
# Does NOT handle user authentication or session management

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routes import articles_router

app = FastAPI(
    title="Admin Blog API",
    description="Administrative API for managing blog articles",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(articles_router)

@app.get("/", summary="API Health Check")
async def root():
    """Health check endpoint"""
    return {"message": "Admin Blog API is running", "version": "1.0.0"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)