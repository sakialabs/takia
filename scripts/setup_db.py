#!/usr/bin/env python3
"""
Database setup script - Works on Windows, Mac, and Linux

Creates all database tables for Takia platform
"""

import sys
import os

# Add backend to path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'backend'))

try:
    from app.db.base import Base, engine
    from app.models import User, Kitchen  # Import all models
    
    print("🔧 Setting up Takia database...")
    print(f"📍 Database: {engine.url}")
    
    # Create all tables
    Base.metadata.create_all(bind=engine)
    
    print("✅ Database tables created successfully!")
    print("\nTables created:")
    print("  - users")
    print("  - contact_info")
    print("  - kitchens")
    print("  - verified_kitchen_details")
    print("  - kitchen_inventory")
    print("\n🚀 Ready to start the server!")
    print("   Run: uvicorn app.main:app --reload")
    
except Exception as e:
    print(f"❌ Error setting up database: {e}")
    print("\nMake sure:")
    print("  1. PostgreSQL is running")
    print("  2. DATABASE_URL is set in backend/.env")
    print("  3. Database exists (createdb takia)")
    sys.exit(1)
