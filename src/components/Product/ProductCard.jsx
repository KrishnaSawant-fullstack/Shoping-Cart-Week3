import React from "react";
import { useProductContext } from "../../context/ProductContext"; 

const ProductCard = ({ product }) => {
  const { addToCart } = useProductContext(); 

  return (
    <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="h-40 bg-gray-200 rounded-md mb-3 flex items-center justify-center overflow-hidden">
        {product.thumbnail ? (
          <img
            src={product.thumbnail}
            alt={product.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-gray-500">No Image</span>
        )}
      </div>

      <h3 className="font-semibold text-gray-800 mb-1">{product.title}</h3>

      <p className="text-sm text-gray-600 mb-2">{product.category}</p>

      <div className="flex justify-between items-center mb-3">
        <span className="text-red-500 text-sm font-medium">
          {product.stock !== 0 ? "in stock" : "out of stock"}
        </span>
        <span className="font-bold text-gray-900">${product.price}</span>
      </div>

      <button
        onClick={() => addToCart(product)}
        className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition-colors text-sm font-medium">
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;