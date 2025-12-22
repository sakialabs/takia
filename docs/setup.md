# Takia Setup Guide

Quick start for development.

## Prerequisites

- **Node.js 18+** and npm (or use nvm)
- **Python 3.11+** (conda recommended)
- **PostgreSQL 14+**

---

## Backend Setup

### Option 1: Using Conda

```bash
# Create conda environment
cd backend
conda env create -f environment.ymly

# Activate environment
conda activate takia

# Verify installation
python --version  # Should be 3.11+
```

### Option 2: Using pip + venv

```bash
cd backend
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Activate (Mac/Linux)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### Run Backend

```bash
# Make sure conda env is activated (or venv)
uvicorn app.main:app --reload --port 8000
```

API docs at `http://localhost:8000/docs`

### Environment Variables

Copy `backend/.env.example` to `backend/.env`:

```bash
DATABASE_URL=postgresql://user:pass@localhost/takia
SECRET_KEY=your-secret-key-here
```

---

## Frontend Setup

### Fix npm if needed

If you get "Exit prior to config file resolving" error, try:

**Option 1: Use yarn instead (recommended)**
```bash
cd frontend
corepack enable  # Built into Node.js 16+
yarn install
yarn dev
```

**Option 2: Reinstall npm**
- Download and reinstall Node.js from nodejs.org
- This will fix npm

**Option 3: Use npx**
```bash
npx npm install
npx npm run dev
```

See `frontend/fix-npm.md` for more details.

### Install and Run

```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:3000`

### Environment Variables

Create `frontend/.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_CHUMA_API_URL=http://localhost:8001
```

---

## Project Structure

```
takia/
├── frontend/          # Next.js app
│   ├── app/          # Pages and layouts
│   ├── components/   # React components
│   ├── lib/          # Utilities
│   └── styles/       # Global styles (Takia colors)
├── backend/          # FastAPI services
│   ├── app/
│   │   ├── api/      # Route handlers
│   │   ├── core/     # Config
│   │   ├── db/       # Database
│   │   ├── models/   # SQLAlchemy models
│   │   └── schemas/  # Pydantic schemas
│   ├── tests/        # Pytest tests
│   └── environment.yml  # Conda environment
└── docs/             # Documentation
```

---

## Database Setup

```bash
# Create database
createdb takia

# Run migrations (when available)
cd backend
alembic upgrade head
```

---

## Testing

### Frontend
```bash
cd frontend
npm test
```

### Backend
```bash
cd backend
conda activate takia  # or activate venv
pytest
pytest --cov=app tests/  # With coverage
```

---

## Common Issues

### Frontend npm errors

**"Exit prior to config file resolving":**
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**Module not found errors:**
- Ensure Node.js 18+ is installed: `node --version`
- Try deleting `.next` folder: `rm -rf .next`

### Backend import errors

**"No module named 'app'":**
```bash
# Make sure you're in the backend directory
cd backend

# Activate conda environment
conda activate takia

# Reinstall if needed
pip install -r requirements.txt
```

### Database connection errors

**"could not connect to server":**
- Ensure PostgreSQL is running
- Check DATABASE_URL in `.env`
- Create the database: `createdb takia`

### Conda environment issues

**"conda: command not found":**
- Install Miniconda or Anaconda
- Restart terminal after installation

**Environment activation fails:**
```bash
# List environments
conda env list

# Remove and recreate if corrupted
conda env remove -n takia
conda env create -f environment.yml
```

---

## Next Steps

1. **Understand the mission:** [docs/manifesto.md](docs/manifesto.md)
2. **Launch guidance:** [docs/pilot.md](docs/pilot.md)
3. **Implementation roadmap:** [docs/tasks.md](docs/tasks.md)
4. **Design system:** [docs/visuals.md](docs/visuals.md)

---

## Development Workflow

```bash
# Terminal 1: Backend
cd backend
conda activate takia
uvicorn app.main:app --reload

# Terminal 2: Frontend
cd frontend
npm run dev

# Terminal 3: Tests
cd backend
conda activate takia
pytest --watch
```

---

**Remember:** Code is secondary. Dignity is primary.
