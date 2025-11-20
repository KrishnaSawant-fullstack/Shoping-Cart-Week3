import React from "react";
import { useProductContext } from "../../hooks/useContextProduct";

const ProductCard = ({ product }) => {
  const { addToCart } = useProductContext();

  if (!product) {
    return <div className="p-4 border">No product data</div>;
  }

  const hasImage = product.thumbnail && product.thumbnail.length > 0;

  return (
    <div className="bg-white border p-4 rounded shadow-sm hover:shadow transition">
      <div className="h-36 bg-gray-200 flex items-center justify-center mb-3 overflow-hidden">
        {hasImage ? (
          <img
            src={product.thumbnail}
            alt={product.title}
            className="object-cover w-full h-full"
          />
        ) : (
          <div className="text-gray-500 text-sm">No Image</div>
        )}
      </div>

      <h3 className="font-semibold text-gray-800 text-base mb-1">
        {product.title}
      </h3>

      <p className="text-gray-600 text-sm mb-2">
        {product.category || "unknown"}
      </p>

      <div className="flex justify-between items-center mb-3">
        <span
          className={
            product.stock > 0
              ? "text-green-600 text-sm"
              : "text-red-500 text-sm"
          }>
          {product.stock > 0 ? "In stock" : "Out of stock"}
        </span>

        <span className="font-bold text-gray-900 text-sm">
          ${product.price}
        </span>
      </div>

      <button
        onClick={() => addToCart(product)}
        className="bg-black text-white w-full py-2 text-sm rounded hover:bg-gray-800">
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
