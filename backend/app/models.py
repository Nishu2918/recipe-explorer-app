from sqlalchemy import Column, Integer, String, Float, Text
from sqlalchemy.dialects.sqlite import JSON as SQLITE_JSON
from .database import Base

class Recipe(Base):
    __tablename__ = "recipes"

    id = Column(Integer, primary_key=True, index=True)
    cuisine = Column(String, index=True, nullable=True)
    title = Column(String, index=True, nullable=False)
    rating = Column(Float, index=True, nullable=True)
    prep_time = Column(Integer, nullable=True)
    cook_time = Column(Integer, nullable=True)
    total_time = Column(Integer, nullable=True)
    description = Column(Text, nullable=True)
    nutrients = Column(SQLITE_JSON, nullable=True)
    serves = Column(String, nullable=True)
    # Derived column for fast calories filtering; kept nullable.
    calories = Column(Integer, index=True, nullable=True)
