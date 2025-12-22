"""
Takia Core API - Main FastAPI application entry point
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api import auth, kitchens

app = FastAPI(
    title=settings.APP_NAME,
    description="Community-led kitchen movement for food security and dignity",
    version=settings.VERSION,
)

# CORS middleware for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(kitchens.router)


@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "service": settings.APP_NAME,
        "status": "operational",
        "version": settings.VERSION,
        "message": "Infrastructure for care"
    }


@app.get("/health")
async def health_check():
    """Detailed health check"""
    return {
        "status": "healthy",
        "database": "configured",
        "version": settings.VERSION
    }
