import React from "react";
import ProductCard from "./ProductCard";
import { useProductContext } from "../../hooks/useContextProduct";

const ProductGrid = () => {
  const { products, loading, error, currentPage, totalPages, setCurrentPage } =
    useProductContext();

  if (loading) {
    return (
      <div className="py-8 text-center text-gray-700">Loading products...</div>
    );
  }

  if (error) {
    return <div className="py-8 text-center text-red-500">Error: {error}</div>;
  }

  const noProducts = !products || products.length === 0;

  return (
    <div className="max-w-7xl mx-auto px-5 py-8">
      {noProducts ? (
        <p className="text-center text-gray-500">No products found.</p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {products.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-5 mt-8">
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-gray-300 rounded-md disabled:opacity-50">
            Prev
          </button>

          <span className="text-gray-700 text-sm">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-gray-300 rounded-md disabled:opacity-50">
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductGrid;
