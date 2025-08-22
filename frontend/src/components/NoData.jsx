import React from "react";

const NoData = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center p-6 text-center text-gray-400">
      <h2 className="text-lg font-semibold">{message || "No data found"}</h2>
      <p className="text-sm mt-2">Try adjusting filters or search criteria.</p>
    </div>
  );
};

export default NoData;
