import React from "react";
import { useProductContext } from "../../hooks/useContextProduct";

const CartSidebar = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, clearCart } = useProductContext();

  if (!isOpen) {
    return null;
  }

  let total = 0;
  cart.forEach((i) => {
    total = total + i.price * i.quantity;
  });

  return (
    <div className="fixed right-0 top-0 bg-white h-full w-72 border-l z-50 flex flex-col">
      <div className="p-3 border-b flex justify-between">
        <h2 className="font-bold">Cart</h2>
        <button onClick={onClose}>x</button>
      </div>

      <div className="p-3 overflow-auto">
        {cart.length === 0 && (
          <p className="text-gray-600 text-sm">No items in cart</p>
        )}

        {cart.length > 0 &&
          cart.map((item) => (
            <div
              key={item.id}
              className="flex border-b pb-2 mb-2 gap-2"
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-14 h-14 object-cover"
              />

              <div className="flex-1">
                <div className="text-sm">{item.title}</div>
                <div className="text-xs text-gray-600">
                  ${item.price} x {item.quantity}
                </div>

                <button
                  className="text-red-500 text-xs"
                  onClick={() => removeFromCart(item.id)}
                >
                  remove
                </button>
              </div>

              <div className="text-sm font-bold">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
      </div>

      {cart.length > 0 && (
        <div className="p-3 border-t">
          <div className="flex justify-between mb-2">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <button
            onClick={clearCart}
            className="bg-red-500 text-white w-full py-2 mb-2"
          >
            Clear Cart
          </button>

          <button className="bg-blue-500 text-white w-full py-2">
            Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default CartSidebar;
