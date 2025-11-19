// contexts/ProductContext.jsx
import React, { createContext, useReducer, useEffect } from "react";
import useProducts from "../hooks/useProducts";

// Create context
export const ProductContext = createContext();

// Initial state
const initialState = {
  products: [],
  cart: []
};

// Action types
const actionTypes = {
  SET_PRODUCTS: "SET_PRODUCTS",
  ADD_TO_CART: "ADD_TO_CART", 
  REMOVE_FROM_CART: "REMOVE_FROM_CART",
  CLEAR_CART: "CLEAR_CART"
};

// Reducer function
const productReducer = (state, action) => {
  switch(action.type) {
    case actionTypes.SET_PRODUCTS:
      return {
        ...state,
        products: action.payload
      };

    case actionTypes.ADD_TO_CART:
      const found = state.cart.find(item => item.id === action.payload.id);
      
      if(found) {
        return {
          ...state,
          cart: state.cart.map(item => 
            item.id === action.payload.id 
              ? {...item, quantity: item.quantity + 1}
              : item
          )
        };
      } else {
        return {
          ...state,
          cart: [...state.cart, {...action.payload, quantity: 1}]
        };
      }

    case actionTypes.REMOVE_FROM_CART:
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload)
      };

    case actionTypes.CLEAR_CART:
      return {
        ...state,
        cart: []
      };

    default:
      return state;
  }
};

// Provider component
export const ProductProvider = ({ children }) => {
  const [state, dispatch] = useReducer(productReducer, initialState);
  
  const { data: apiProducts, loading, error } = useProducts();

  useEffect(() => {
    if(apiProducts && apiProducts.length > 0) {
      dispatch({ type: actionTypes.SET_PRODUCTS, payload: apiProducts });
    }
  }, [apiProducts]);

  const setProducts = (products) => {
    dispatch({ type: actionTypes.SET_PRODUCTS, payload: products });
  };

  const addToCart = (product) => {
    dispatch({ type: actionTypes.ADD_TO_CART, payload: product });
  };

  const removeFromCart = (productId) => {
    dispatch({ type: actionTypes.REMOVE_FROM_CART, payload: productId });
  };

  const clearCart = () => {
    dispatch({ type: actionTypes.CLEAR_CART });
  };

  const value = {
    products: state.products,
    cart: state.cart,
    loading,
    error,
    setProducts,
    addToCart,
    removeFromCart,
    clearCart
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};

// Custom hook to use context
export const useProductContext = () => {
  const context = React.useContext(ProductContext);
  if(!context) {
    throw new Error("useProductContext must be used inside ProductProvider");
  }
  return context;
};