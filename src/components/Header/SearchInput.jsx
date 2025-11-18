import React from "react";

const SearchInput = () => {
  return (
    <input
      type="text"
      placeholder="Search products..."
      className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-gray-500"
    />
  );
};


export default SearchInput;
