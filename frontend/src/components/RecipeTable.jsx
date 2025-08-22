import React from "react";
import NoData from "./NoData"; 

const RecipeTable = ({ recipes, onRowClick }) => {
  if (!recipes || recipes.length === 0) {
    return <NoData message="No recipes found. Please try different filters!" />;
  }

  return (
    <table className="table-auto w-full border">
      <thead>
        <tr className="bg-gray-200">
          <th className="px-4 py-2">Title</th>
          <th className="px-4 py-2">Cuisine</th>
          <th className="px-4 py-2">Rating</th>
          <th className="px-4 py-2">Total Time</th>
          <th className="px-4 py-2">Serves</th>
        </tr>
      </thead>
      <tbody>
        {recipes.map((r) => (
          <tr
            key={r.id}
            className="cursor-pointer hover:bg-gray-100"
            onClick={() => onRowClick(r)}
          >
            <td className="px-4 py-2 truncate max-w-xs">{r.title}</td>
            <td className="px-4 py-2">{r.cuisine}</td>
            <td className="px-4 py-2">{r.rating ?? "N/A"}</td>
            <td className="px-4 py-2">
              {r.total_time ? `${r.total_time} min` : "-"}
            </td>
            <td className="px-4 py-2">{r.serves ?? "-"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default RecipeTable;
