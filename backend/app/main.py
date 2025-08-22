from fastapi import FastAPI, Depends, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import func, desc
from typing import Optional, List
from .database import Base, engine, get_db
from .models import Recipe
from .schemas import RecipeOut, PaginatedRecipes
from .utils import parse_comparator

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Recipes API", version="1.0.0")

# CORS for local dev
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/api/recipes", response_model=PaginatedRecipes)
def get_recipes(
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
):
    q = db.query(Recipe)
    total = q.count()
    # Sort by rating DESC, NULLs last by coalescing to -1
    q = q.order_by(desc(func.coalesce(Recipe.rating, -1)))
    items = q.offset((page - 1) * limit).limit(limit).all()
    return {
        "page": page,
        "limit": limit,
        "total": total,
        "data": items,
    }

@app.get("/api/recipes/search")
def search_recipes(
    calories: Optional[str] = None,
    title: Optional[str] = None,
    cuisine: Optional[str] = None,
    total_time: Optional[str] = None,
    rating: Optional[str] = None,
    page: Optional[int] = Query(None, ge=1),
    limit: Optional[int] = Query(None, ge=1, le=100),
    db: Session = Depends(get_db),
):
    q = db.query(Recipe)

    if title:
        like = f"%{title.strip()}%"
        q = q.filter(Recipe.title.ilike(like))

    if cuisine:
        # Allow partial match for convenience
        like = f"%{cuisine.strip()}%"
        q = q.filter(Recipe.cuisine.ilike(like))

    if rating:
        op, val = parse_comparator(rating)
        if op and val is not None:
            if op == '>=':
                q = q.filter(Recipe.rating >= val)
            elif op == '<=':
                q = q.filter(Recipe.rating <= val)
            elif op == '=':
                q = q.filter(Recipe.rating == val)

    if total_time:
        op, val = parse_comparator(total_time)
        if op and val is not None:
            val = int(val)
            if op == '>=':
                q = q.filter(Recipe.total_time >= val)
            elif op == '<=':
                q = q.filter(Recipe.total_time <= val)
            elif op == '=':
                q = q.filter(Recipe.total_time == val)

    if calories:
        op, val = parse_comparator(calories)
        if op and val is not None:
            val = int(val)
            if op == '>=':
                q = q.filter(Recipe.calories >= val)
            elif op == '<=':
                q = q.filter(Recipe.calories <= val)
            elif op == '=':
                q = q.filter(Recipe.calories == val)

    # If pagination is provided, return paginated response; else return list.
    if page is not None and limit is not None:
        total = q.count()
        # Sort by rating DESC for deterministic results
        q = q.order_by(desc(func.coalesce(Recipe.rating, -1)))
        items = q.offset((page - 1) * limit).limit(limit).all()
        return {
            "page": page,
            "limit": limit,
            "total": total,
            "data": items,
        }
    else:
        items = q.order_by(desc(func.coalesce(Recipe.rating, -1))).all()
        return {"data": items}
