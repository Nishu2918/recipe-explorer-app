import React, { useState, useEffect } from "react";
import RecipeTable from "../components/RecipeTable";
import RecipeDrawer from "../components/RecipeDrawer";
import SearchFilters from "../components/SearchFilters";
import PaginationControls from "../components/PaginationControls";

const Recipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(15); // default 15 as per requirement
  const [total, setTotal] = useState(0);
  const [filters, setFilters] = useState({});

  // fetch recipes (all or filtered)
  const fetchRecipes = async () => {
    let url = `http://127.0.0.1:8000/api/recipes?page=${page}&limit=${limit}`;

    // if filters applied → use /search endpoint
    if (filters.title || filters.cuisine || filters.rating) {
      const params = new URLSearchParams();
      if (filters.title) params.append("title", filters.title);
      if (filters.cuisine) params.append("cuisine", filters.cuisine);
      if (filters.rating) params.append("rating", `>=${filters.rating}`);
      params.append("page", page);
      params.append("limit", limit);
      url = `http://127.0.0.1:8000/api/recipes/search?${params.toString()}`;
    }

    const res = await fetch(url);
    const data = await res.json();

    // Handle search vs paginated response shape
    if (data.data) {
      setRecipes(data.data);
      setTotal(data.total ?? data.data.length);
    } else if (data.page) {
      setRecipes(data.data);
      setTotal(data.total);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, [page, limit, filters]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Recipes</h1>

      {/* Filters */}
      <SearchFilters onSearch={(f) => { setFilters(f); setPage(1); }} />

      {/* Recipes Table */}
      <RecipeTable recipes={recipes} onRowClick={setSelectedRecipe} />

      {/* Pagination */}
      <PaginationControls
        page={page}
        total={total}
        limit={limit}
        onPageChange={setPage}
      />

      {/* Drawer */}
      <RecipeDrawer recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
    </div>
  );
};

export default Recipes;
