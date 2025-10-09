import React from "react";
import useProducts from "../hooks/useProduct";

const AppsDetails = () => {
  const [products] = useProducts();

  return (
    <>
   {
    products
   }
    </>
  );
};

export default AppsDetails;
