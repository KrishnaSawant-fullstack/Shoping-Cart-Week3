import React from "react";
import Header from "./components/Header/Header";
import ProductGrid from "./Product/ProductGrid";
import { ProductProvider } from "./context/ProductContext";

const App = () => {
  return (
    <ProductProvider>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <ProductGrid />
      </div>
    </ProductProvider>
  );
};
export default App;
