import { CiShoppingCart } from "react-icons/ci";
import SearchInput from "./SearchInput";
import { useProductContext } from "../../hooks/useContextProduct";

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
        className="p-2 bg-gray-600 text-white flex justify-center items-center">
        <CiShoppingCart className="w-6 h-6" />

        {totalItems > 0 && (
          <span className="ml-1 bg-red-600 text-white px-1 text-xs">
            {totalItems}
          </span>
        )}
      </button>
    </div>
  );
};

export default Header;
