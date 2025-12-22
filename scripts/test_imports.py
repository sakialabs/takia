#!/usr/bin/env python3
"""
Import test script - Works on Windows, Mac, and Linux

Verifies all Python imports work correctly
"""

import sys
import os

# Add backend to path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'backend'))

print("🧪 Testing Takia imports...")

try:
    from app.models import User, UserRole, Kitchen, KitchenInventory
    print("✅ Models imported successfully")
except Exception as e:
    print(f"❌ Model import failed: {e}")
    sys.exit(1)

try:
    from app.schemas import UserCreate, KitchenCreate, Token
    print("✅ Schemas imported successfully")
except Exception as e:
    print(f"❌ Schema import failed: {e}")
    sys.exit(1)

try:
    from app.api import auth, kitchens
    print("✅ API routers imported successfully")
except Exception as e:
    print(f"❌ API import failed: {e}")
    sys.exit(1)

try:
    from app.core.security import get_password_hash, verify_password
    print("✅ Security utilities imported successfully")
except Exception as e:
    print(f"❌ Security import failed: {e}")
    sys.exit(1)

try:
    from app.core.config import settings
    print(f"✅ Config loaded successfully (APP_NAME: {settings.APP_NAME})")
except Exception as e:
    print(f"❌ Config import failed: {e}")
    sys.exit(1)

print("\n🎉 All imports successful!")
print("\n📋 Next steps:")
print("  1. Set up database: python scripts/setup_db.py")
print("  2. Start server: cd backend && uvicorn app.main:app --reload")
print("  3. Visit API docs: http://localhost:8000/docs")
