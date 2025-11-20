import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";

export const useProductContext = () => {
  const context = useContext(ProductContext);
  if (!context) throw new Error("issue hai bhai");
  return context;
};
