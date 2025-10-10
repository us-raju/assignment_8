import React, { useEffect, useState } from "react";
import useProducts from "../../hooks/useProduct";

import NotFound from "../NotFound/NotFound";
import ProductCard from "../../Component/ProductCard";

const Allapps = () => {
  const [products] = useProducts();
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  useEffect(() => {
    if (products.length > 0) {
      setLoading(false);
    }
  },[products]);
  const handleSearch = (e) => {
    setSearch(e.target.value);
    setLoading(true);
    setTimeout(() => setLoading(false), 100);
  };
  const term = search.trim().toLocaleLowerCase();
  const filterdProduct = products.filter((product) =>
    product.title.toLocaleLowerCase().includes(term)
  );
  const searchedProduct = term ? filterdProduct : products;
  const noResult = term && searchedProduct.length === 0;

  return (
    <>
      <section>
        <div className="my_container">
          <div className="mx-2 m-auto">
            <div className="text-center mt-20 mb-10">
              <h1 className="text-[#001931] text-3xl sm:text-5xl font-bold mb-4">
                Our All Applications
              </h1>
              <p className="text-[#627382] text-[16px] sm:text-[20px]">
                Explore All Apps on the Market developed by us. We code for
                Millions
              </p>
            </div>
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center sm:text-2xl font-semibold text-[#001931]">
                <span>({searchedProduct.length})</span>
                <h3>Apps Found</h3>
              </div>
              <div className="w-52 sm:w-[279px]">
                <label className="input">
                  <svg
                    className="h-[1.5em] opacity-50"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                  >
                    <g
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="2.5"
                      fill="none"
                      stroke="currentColor"
                    >
                      <circle cx="11" cy="11" r="8"></circle>
                      <path d="m21 21-4.3-4.3"></path>
                    </g>
                  </svg>
                  <input
                    type="search"
                    value={search}
                    onChange={handleSearch}
                    className="grow focus:right-1 text-[16px]"
                    placeholder="Search"
                  />
                </label>
              </div>
            </div>
          </div>
          <div className="mx-2">
            {loading ? (
              <div className="text-center">
                <span className="loading loading-infinity  w-28 h-28"></span>
              </div>
            ) : noResult ? (
              <NotFound></NotFound>
            ) : (
              <div className="grid gap-5 ga grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mb-10">
                {searchedProduct.map((product) => (
                  <ProductCard key={product.id} product={product}></ProductCard>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Allapps;
