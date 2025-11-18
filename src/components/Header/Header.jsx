import React from "react";
import { CiShoppingCart } from "react-icons/ci";
import SearchInput from "./SearchInput";

const Header = () => {
  return (
    <div className="flex items-center justify-between bg-[#1a1a1a] px-6 py-4 border-b border-gray-700">
      <h1 className="text-xl font-semibold text-white">ReactCart</h1>
      <div className="flex-1 max-w-md mx-8">
        <SearchInput />
      </div>
      <div className="relative">
        <CiShoppingCart className="w-8 h-8 text-white" />
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-s rounded-md w-5 h-5 flex items-center justify-center">
          3
        </span>
      </div>
    </div>
  );
};

export default Header;
