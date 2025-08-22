import React, { useState } from "react";

const RecipeDrawer = ({ recipe, onClose }) => {
  const [showTimes, setShowTimes] = useState(false);
  if (!recipe) return null;

  const requiredNutrients = [
    "calories",
    "carbohydrateContent",
    "cholesterolContent",
    "fiberContent",
    "proteinContent",
    "saturatedFatContent",
    "sodiumContent",
    "sugarContent",
    "fatContent",
  ];

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-30"
        onClick={onClose}
      />

      {/* Drawer */}
      <aside className="fixed top-0 right-0 h-full w-full sm:w-[420px] md:w-[480px] lg:w-[520px] bg-white shadow-2xl z-40 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <div className="min-w-0">
            <h2 className="text-lg font-bold truncate">{recipe.title}</h2>
            <p className="text-sm text-gray-500 truncate">
              {recipe.cuisine || "-"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-black text-2xl leading-none"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        {/* Scrollable content */}
        <div className="p-4 space-y-4 overflow-y-auto">
          <div>
            <span className="font-semibold">Description:</span>{" "}
            <span>{recipe.description || "No description"}</span>
          </div>

          {/* Total Time with expand/collapse */}
          <div className="border rounded-lg">
            <button
              type="button"
              onClick={() => setShowTimes((s) => !s)}
              className="w-full flex items-center justify-between p-3"
            >
              <span className="font-semibold">
                Total Time: {recipe.total_time ?? "-"} mins
              </span>
              <span className="text-sm text-blue-600">
                {showTimes ? "Hide details ▲" : "Show details ▼"}
              </span>
            </button>

            {showTimes && (
              <div className="px-3 pb-3 text-sm text-gray-700">
                <div>Prep Time: {recipe.prep_time ?? "-"} mins</div>
                <div>Cook Time: {recipe.cook_time ?? "-"} mins</div>
              </div>
            )}
          </div>

          {/* Serves */}
          <div>
            <span className="font-semibold">Serves:</span>{" "}
            <span>{recipe.serves ?? "-"}</span>
          </div>

          {/* Nutrition */}
          {recipe.nutrients && (
            <div>
              <h3 className="font-semibold mb-2">Nutrition</h3>
              <div className="overflow-x-auto">
                <table className="table-auto w-full text-sm border">
                  <tbody>
                    {requiredNutrients.map((key) => (
                      <tr key={key}>
                        <td className="border px-2 py-1 font-medium">
                          {formatKey(key)}
                        </td>
                        <td className="border px-2 py-1">
                          {recipe.nutrients[key] ?? "-"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="pb-2" />
        </div>
      </aside>
    </>
  );
};

function formatKey(k) {
  if (k === "calories") return "Calories";
  return k
    .replace(/Content$/, "")
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (s) => s.toUpperCase());
}

export default RecipeDrawer;
