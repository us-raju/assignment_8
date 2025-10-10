import React from "react";

import downloadsImg from "/icon-downloads.png";
import ratingImg from "/icon-ratings.png";
import { Link } from "react-router";
import useProducts from "../hooks/useProduct";

const TrandingApps = () => {
  const [products] = useProducts();
  const featureProducts = products.slice(0, 8);
  return (
    <>
      <section className="my-20 mx-4">
        <div className="my_container">
          <div className="text-center mb-10">
            <h2 className="text-5xl font-bold text-[#001931] mb-4">
              Trending Apps
            </h2>
            <p className="text-[20px] text-[#627382]">
              Explore All Trending Apps on the Market developed by us
            </p>
          </div>

          <div className="grid gap-5 ga grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mb-10">
            {featureProducts.map((product) => (
              <Link to={`/product/${product.id}`} key={product.id}>
                <div
                  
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
              </Link>
            ))}
          </div>
          <div className="text-center">
            <button className="btn px-10 text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">
              <Link to={"/apps"}>Show All</Link>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default TrandingApps;
