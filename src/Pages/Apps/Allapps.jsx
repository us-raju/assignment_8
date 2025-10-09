import React, { useEffect, useState } from "react";
import useProducts from "../../hooks/useProduct";
import downloadsImg from "/icon-downloads.png";
import ratingImg from "/icon-ratings.png";
import NotFound from "../NotFound/NotFound";

const Allapps = () => {
  const [products] = useProducts();
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  useEffect(() => {
    if (products.length > 0) {
      setLoading(false);
    }
  });
  const handleSearch = (e) => {
    setSearch(e.target.value);
    setLoading(true);
    setTimeout(() => setLoading(false), 500);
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
                <div
                  key={product.id}
                  className="card bg-base-100 hover:scale-105 duration-300 ease-in-out cursor-pointer drop-shadow-[0_10px_20px_rgba(0,0,0,0.10)]  p-4"
                >
                  <figure className="bg-[#D9D9D9] w-full h-[316px] md:h-[200px]">
                    <img src={product.image} alt="Shoes" />
                  </figure>
                  <div className="card-body p-0">
                    <h2 className="card-title mt-4">{product.title}</h2>
                    <div className="card-actions justify-between">
                      <div className="badge flex items-center bg-[#F1F5E8] text-[#00D390]">
                        <img
                          className="w-[16px] h-[16px]"
                          src={downloadsImg}
                          alt=""
                        />
                        <span>{product.downloads}</span>
                      </div>
                      <div className="badge bg-[#FFF0E1] text-[#FF8811]">
                        <img
                          className="w-[16px] h-[16px]"
                          src={ratingImg}
                          alt=""
                        />
                        <span>{product.ratingAvg}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Allapps;
