import React from "react";
import ProductCard from "./ProductCard";
import useProducts from "../hooks/useProducts";

const ProductGrid = () => {
  const { products, loading, error } = useProducts();
  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {products?.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
