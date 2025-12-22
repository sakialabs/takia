# Takia Scripts

Helpful scripts for setting up and running Takia on any platform.

## 🚀 Quick Start

### 1. Test Imports
Verify all Python modules load correctly:

```bash
# Windows
python scripts\test_imports.py

# Mac/Linux
python3 scripts/test_imports.py
```

### 2. Setup Database
Create all database tables:

```bash
# Windows
python scripts\setup_db.py

# Mac/Linux
python3 scripts/setup_db.py
```

### 3. Start Development

**Backend:**
```bash
# Windows
cd backend
conda activate takia
uvicorn app.main:app --reload

# Mac/Linux
cd backend
conda activate takia
uvicorn app.main:app --reload
```

**Frontend:**
```bash
# Windows
cd frontend
npm run dev
# or
yarn dev

# Mac/Linux
cd frontend
npm run dev
# or
yarn dev
```

---

## 📝 Script Details

### test_imports.py
**Purpose:** Verify all Python imports work  
**When to use:** After installing dependencies or making changes to imports  
**Cross-platform:** ✅ Works on Windows, Mac, Linux

### setup_db.py
**Purpose:** Create all database tables  
**When to use:** First time setup or after schema changes  
**Requirements:** PostgreSQL running, DATABASE_URL configured  
**Cross-platform:** ✅ Works on Windows, Mac, Linux

---

## 🛠️ Platform-Specific Notes

### Windows
- Use `python` command
- Use backslashes in paths: `scripts\test_imports.py`
- Activate conda: `conda activate takia`

### Mac/Linux
- Use `python3` command
- Use forward slashes in paths: `scripts/test_imports.py`
- Activate conda: `conda activate takia`
- May need to make scripts executable: `chmod +x scripts/*.py`

---

## 🔧 Troubleshooting

**"No module named 'app'"**
- Make sure you're in the project root directory
- Scripts automatically add backend to Python path

**"Database connection failed"**
- Check PostgreSQL is running
- Verify DATABASE_URL in `backend/.env`
- Create database: `createdb takia`

**"Permission denied"**
- Mac/Linux: Make script executable: `chmod +x scripts/setup_db.py`
- Or run with python: `python3 scripts/setup_db.py`

---

## 🌍 Inclusive Design

These scripts are designed to work for everyone:
- ✅ Windows, Mac, and Linux support
- ✅ Clear error messages
- ✅ Step-by-step guidance
- ✅ No assumptions about your setup

**Having issues?** Check SETUP.md for detailed troubleshooting.

---

**Remember:** Code is secondary. Dignity is primary.
