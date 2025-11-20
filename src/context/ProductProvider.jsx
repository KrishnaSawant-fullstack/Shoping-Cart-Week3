import React, { useReducer, useEffect } from "react";
import useProducts from "../hooks/useProducts";
import { ProductContext } from "./ProductContext";

const initialState = {
  products: [],
  cart: [],
  currentPage: 1,
  itemsPerPage: 20,
  totalProducts: 0,
};

const actions = {
  setProducts: "SET_PRODUCTS",
  addToCart: "ADD_TO_CART",
  removeFromCart: "REMOVE_FROM_CART",
  clearCart: "CLEAR_CART",
  setPage: "SET_CURRENT_PAGE",
  setTotal: "SET_TOTAL_PRODUCTS",
};

function productReducer(state, action) {
  switch (action.type) {
    case actions.setProducts:
      return { ...state, products: action.payload };

    case actions.addToCart:
      const exists = state.cart.find((item) => item.id === action.payload.id);
      if (exists) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      } else {
        return {
          ...state,
          cart: [...state.cart, { ...action.payload, quantity: 1 }],
        };
      }

    case actions.removeFromCart:
      return {
        ...state,
        cart: state.cart.filter((c) => c.id !== action.payload),
      };

    case actions.clearCart:
      return { ...state, cart: [] };

    case actions.setPage:
      return { ...state, currentPage: action.payload };

    case actions.setTotal:
      return { ...state, totalProducts: action.payload };

    default:
      return state;
  }
}

export function ProductProvider({ children }) {
  const [state, dispatch] = useReducer(productReducer, initialState);

  const { data, loading, error, total } = useProducts(
    state.currentPage,
    state.itemsPerPage
  );

  useEffect(() => {
    if (data && data.length) {
      dispatch({ type: actions.setProducts, payload: data });
    }

    if (total) {
      dispatch({ type: actions.setTotal, payload: total });
    }
  }, [data, total]);

  const handlePageChange = (p) => {
    dispatch({ type: actions.setPage, payload: p });
  };

  const contextValue = {
    products: state.products,
    cart: state.cart,
    currentPage: state.currentPage,
    itemsPerPage: state.itemsPerPage,
    totalProducts: state.totalProducts,
    totalPages: Math.ceil(state.totalProducts / state.itemsPerPage),
    loading,
    error,

    addToCart: (item) => dispatch({ type: actions.addToCart, payload: item }),

    removeFromCart: (id) =>
      dispatch({ type: actions.removeFromCart, payload: id }),

    clearCart: () => dispatch({ type: actions.clearCart }),

    setCurrentPage: handlePageChange,
  };

  return (
    <ProductContext.Provider value={contextValue}>
      {children}
    </ProductContext.Provider>
  );
}
