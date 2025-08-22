# Recipes Assessment – Frontend (React + Vite)

## Quick Start
```bash
cd frontend
npm install
# Optionally set API base:
cp .env.example .env
# edit .env if backend not on http://localhost:8000

npm run dev  # open http://localhost:5173
```
- Table shows Title (truncated), Cuisine, Star Rating, Total Time, Serves.
- Click a row to view details in a right-side drawer.
- Use the header inputs to filter (uses `/api/recipes/search`).
- Pagination sizes: 15, 20, 30, 50 per page.
- Fallback message shows when no results/data.
