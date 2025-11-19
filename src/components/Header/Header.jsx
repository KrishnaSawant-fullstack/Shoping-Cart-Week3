// components/Header/Header.jsx
import React from "react";
import { CiShoppingCart } from "react-icons/ci";
import SearchInput from "./SearchInput";
import { useProductContext } from "../../context/ProductContext";

const Header = ({ onCartOpen }) => {
  const { cart } = useProductContext();

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className=" sticky top-0 z-30 flex items-center justify-between bg-[#1a1a1a] px-6 py-4 border-b border-gray-700">
      <h1 className="text-xl font-semibold text-white">ReactCart</h1>

      <div className="flex-1 max-w-md mx-8">
        <SearchInput />
      </div>

      <button
        onClick={onCartOpen}
        className="relative p-2 hover:bg-gray-700 rounded-lg transition-colors">
        <CiShoppingCart className="w-8 h-8 text-white" />

        {totalItems > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-md w-5 h-5 flex items-center justify-center">
            {totalItems}
          </span>
        )}
      </button>
    </div>
  );
};

export default Header;
