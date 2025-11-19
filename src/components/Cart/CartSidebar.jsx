// components/Cart/CartSidebar.jsx
import React from "react";
import { useProductContext } from "../../context/ProductContext";

const CartSidebar = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, clearCart } = useProductContext();

  if (!isOpen) return null;

  let total = 0;
  cart.forEach((item) => {
    total += item.price * item.quantity;
  });

  return (
    <div className="fixed top-0 right-0 w-80 h-full bg-white border-l border-gray-300 z-50 flex flex-col">
      <div className="p-4 border-b border-gray-300 flex justify-between items-center flex-shrink-0">
        <h2 className="text-lg font-bold">Cart</h2>
        <button onClick={onClose} className="text-gray-600">
          X
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        {cart.length === 0 ? (
          <p className="text-gray-500 text-center">No items in cart</p>
        ) : (
          cart.map((item) => (
            <div
              key={item.id}
              className="flex gap-3 border-b border-gray-200 py-3">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-12 h-12 object-cover rounded"
              />
              <div className="flex-1">
                <h4 className="font-medium text-sm">{item.title}</h4>
                <p className="text-gray-600 text-sm">
                  ${item.price} × {item.quantity}
                </p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 text-xs">
                  Remove
                </button>
              </div>
              <div className="font-bold">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))
        )}
      </div>


      {cart.length > 0 && (
        <div className="p-4 border-t border-gray-300 flex-shrink-0">
          <div className="flex justify-between font-bold mb-3">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button
            onClick={clearCart}
            className="w-full bg-red-500 text-white py-2 rounded mb-2">
            Clear Cart
          </button>
          <button className="w-full bg-blue-500 text-white py-2 rounded">
            Checkout
          </button>
        </div>
      )}

      
    </div>
  );
};

export default CartSidebar;
