-- Minimal SQL schema (SQLite) that matches SQLAlchemy models.
CREATE TABLE IF NOT EXISTS recipes (
    id INTEGER PRIMARY KEY,
    cuisine VARCHAR,
    title VARCHAR NOT NULL,
    rating FLOAT,
    prep_time INT,
    cook_time INT,
    total_time INT,
    description TEXT,
    nutrients JSON,
    serves VARCHAR,
    calories INT
);
CREATE INDEX IF NOT EXISTS idx_recipes_rating ON recipes(rating);
CREATE INDEX IF NOT EXISTS idx_recipes_cuisine ON recipes(cuisine);
CREATE INDEX IF NOT EXISTS idx_recipes_calories ON recipes(calories);
