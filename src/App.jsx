// App.jsx
import React, { useState } from "react";
import Header from "./components/Header/Header";
import ProductGrid from "./components/Product/ProductGrid";
import CartSidebar from "./components/Cart/CartSidebar";
import { ProductProvider } from "./context/ProductProvider";

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <ProductProvider>
      <div className="min-h-screen bg-gray-50">
        <Header onCartOpen={() => setIsCartOpen(true)} />
        <ProductGrid />
        <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      </div>
    </ProductProvider>
  );
}

export default App;
