# Recipes Assessment – Backend (FastAPI + SQLite)

## Quick Start

```bash
cd backend
python -m venv .venv
# Windows
. .venv/Scripts/activate
# macOS/Linux
# source .venv/bin/activate

pip install -r requirements.txt

# Seed DB from JSON
python -m app.seed -j app/data/US_recipes.json

# Run API
uvicorn app.main:app --reload --port 8000
```

- API base: `http://localhost:8000`
- Docs: `http://localhost:8000/docs`

## Endpoints

### 1) Get All (paginated, sorted by rating desc)

`GET /api/recipes?page=1&limit=15`

Response:
```json
{
  "page": 1,
  "limit": 15,
  "total": 999,
  "data": [ { ...recipe } ]
}
```

### 2) Search

`GET /api/recipes/search?calories=<=400&title=pie&rating=>=4.5&total_time=<=60&cuisine=Italian`

- Supports optional `page` and `limit` for pagination:
  `GET /api/recipes/search?...&page=1&limit=20`

Response (paginated mode):
```json
{
  "page": 1,
  "limit": 20,
  "total": 12,
  "data": [ { ...recipe } ]
}
```
Response (non-paginated mode):
```json
{ "data": [ { ...recipe } ] }
```

### Notes
- Numeric fields with `"NaN"` are stored as `NULL`.
- `nutrients` is kept as JSON; a derived `calories` integer column is stored for efficient filtering.
- Sorting is deterministic using rating DESC (NULLs last).
