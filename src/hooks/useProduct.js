import axios from "axios";
import { useEffect, useState } from "react";

const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [active, setActive] = useState([]);

  useEffect(() => {
    axios("../ApplicationData.json").then((data) => setProducts(data.data));
  }, []);
  return [products, active,setActive ];
};

export default useProducts;
