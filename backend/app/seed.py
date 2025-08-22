import json
import argparse
from sqlalchemy.orm import Session
from .database import SessionLocal, engine
from .models import Recipe
from .utils import to_int_or_none, to_num_or_none, extract_calories
from .database import Base

def load_json(json_path):
    with open(json_path, "r", encoding="utf-8") as f:
        obj = json.load(f)   # load as dict
        if isinstance(obj, dict):
            # Recipes stored under keys "0", "1", ...
            return list(obj.values())
        elif isinstance(obj, list):
            # If it's already a list
            return obj
        else:
            return [obj]


def seed(db: Session, data: list[dict]):
    count = 0
    for r in data:
        # Clean values safely
        title = r.get("title")
        if not title or str(title).lower() == "nan":
            title = "Untitled"

        cuisine = r.get("cuisine")
        if cuisine and str(cuisine).lower() == "nan":
            cuisine = None

        description = r.get("description")
        if description and str(description).lower() == "nan":
            description = None

        nutrients = r.get("nutrients")
        if nutrients and str(nutrients).lower() == "nan":
            nutrients = None

        serves = r.get("serves")
        if serves and str(serves).lower() == "nan":
            serves = None

        recipe = Recipe(
            cuisine=cuisine,
            title=title,
            rating=to_num_or_none(r.get("rating")),
            prep_time=to_int_or_none(r.get("prep_time")),
            cook_time=to_int_or_none(r.get("cook_time")),
            total_time=to_int_or_none(r.get("total_time")),
            description=description,
            nutrients=nutrients,
            serves=serves,
            calories=extract_calories(nutrients),
        )
        db.add(recipe)
        count += 1

    db.commit()
    return count


def main():
    parser = argparse.ArgumentParser(description="Seed recipes.db from a JSON file")
    parser.add_argument("--json", "-j", required=True, help="Path to recipes JSON file")
    args = parser.parse_args()

    # Ensure tables exist
    Base.metadata.create_all(bind=engine)

    data = load_json(args.json)
    with SessionLocal() as db:
        # Clear existing table for idempotency
        db.query(Recipe).delete()
        db.commit()
        count = seed(db, data)
        print(f"Inserted {count} recipes.")

if __name__ == "__main__":
    main()
