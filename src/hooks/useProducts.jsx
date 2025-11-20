import React, { useEffect, useState } from "react";

const useProducts = (page = 1, limit = 20) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errMsg, setErrMsg] = useState("");
  const [total, setTotal] = useState(0);

  useEffect(() => {
    async function getProducts() {
      setLoading(true);

      try {
        const skip = (page - 1) * limit;

        const res = await fetch(
          "https://dummyjson.com/products?limit=" + limit + "&skip=" + skip
        );

        if (!res.ok) {
          throw new Error("data nahi mil raha");
        }

        const resData = await res.json();

        if (resData && resData.products) {
          setData(resData.products);
          setTotal(resData.total || 0);
        }
      } catch (e) {
        setErrMsg(e.message || "apiFatgaya");
      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, [page, limit]);

  return {
    data,
    loading,
    error: errMsg,
    total,
  };
};

export default useProducts;
