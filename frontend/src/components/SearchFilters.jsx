import React, { useState } from "react";

const SearchFilters = ({ onSearch }) => {
  const [title, setTitle] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [rating, setRating] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ title, cuisine, rating });
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border px-2 py-1"
      />
      <input
        type="text"
        placeholder="Cuisine"
        value={cuisine}
        onChange={(e) => setCuisine(e.target.value)}
        className="border px-2 py-1"
      />
      <input
        type="text"
        placeholder="Rating >= ?"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        className="border px-2 py-1"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-1">
        Search
      </button>
    </form>
  );
};

export default SearchFilters;
