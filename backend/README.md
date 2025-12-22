# Takia Backend

FastAPI core services for Takia platform.

## Structure

```
backend/
├── app/
│   ├── api/          # API route handlers
│   ├── core/         # Config, security, dependencies
│   ├── db/           # Database connection and migrations
│   ├── models/       # SQLAlchemy models
│   ├── schemas/      # Pydantic schemas
│   └── main.py       # FastAPI app entry point
└── tests/            # Pytest tests
```

## Quick Start

### Using Conda (Recommended)

```bash
# Create and activate environment
conda env create -f environment.yml
conda activate takia

# Run development server
uvicorn app.main:app --reload --port 8000
```

### Using pip + venv

```bash
# Install dependencies
pip install -r requirements.txt

# Run development server
uvicorn app.main:app --reload --port 8000
```

## Environment

Copy `.env.example` to `.env` and configure:

```
DATABASE_URL=postgresql://user:pass@localhost/takia
SECRET_KEY=your-secret-key
```

## Testing

```bash
# Run all tests
pytest

# Run with coverage
pytest --cov=app tests/
```

## Tech Stack

- **FastAPI** - Modern Python web framework
- **PostgreSQL** - Primary database
- **SQLAlchemy** - ORM
- **Pydantic** - Data validation
- **Pytest + Hypothesis** - Testing

## Principles

- Dignity first in all endpoints
- Privacy by default
- Human override always available
- Crisis-ready error handling
