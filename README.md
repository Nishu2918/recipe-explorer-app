# Recipe Data Collection and API

## Overview
This project is a full-stack recipe management application. It parses recipe data from a JSON file, stores it in a database, and exposes a RESTful API with features like pagination, sorting, and searching. The frontend renders the recipe data in a table and provides a detail drawer with nutrition and preparation info.

---

## Features
- Parse JSON recipe data and store in a database ✅  
- REST API for all recipes with pagination & sorting ✅  
- Search API for filtering recipes by title, cuisine, rating, total time, and calories ✅  
- Frontend table with truncated title, cuisine, rating (stars), total time, and serves ✅  
- Detail drawer on row click showing description, expanded total time, prep/cook times, and nutrition table ✅  
- Field-level search filters and server-side search using `/search` API ✅  
- Pagination with customizable results per page (15–50) ✅  
- Fallback screens when no data or no results found ✅  

---

## Tech Stack
- **Backend:** FastAPI, Python  
- **Frontend:** React (Vite), JavaScript  
- **Database:** SQLite / PostgreSQL (JSONB for nutrients)  
- **Dependencies:** Listed in `requirements.txt` and `package.json`  

---


## Getting Started

### Clone the repository
```bash
git clone <repo-url>
cd <project-folder>

# Backend Setup
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload

# Frontend Setup
cd frontend
npm install
npm run dev

# Frontend Usage

Table displays: Title, Cuisine, Rating (stars), Total Time, Serves
Click a row → detail drawer shows:
Recipe title & cuisine
Description
Total Time (expandable to show prep & cook times)
Nutrition table (calories, protein, fat, sugar, sodium, fiber, cholesterol, saturated fat, carbs)
Field-level filters call /search API dynamically
Pagination with customizable results per page (15–50)
Fallback screens if no data or results found