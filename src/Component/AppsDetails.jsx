import React from "react";
import useProducts from "../hooks/useProduct";
import { useParams } from "react-router";
import downloadImg from "/icon-downloads.png";
import ratingImg from "/icon-ratings.png";
import reviewImg from "/icon-review.png";
import RatingsChart from "../charts/RatingsChart";

const AppsDetails = () => {
  const { id } = useParams();
  const [products] = useProducts();
  const product = products.find((p) => p.id === Number(id));
  if (!product) {
    return (
      <div className="text-center">
        <span className="loading loading-infinity  w-28 h-28"></span>
      </div>
    );
  }

  return (
    <>
      {
        <section className=" mt-20 mb-20">
          <div className="my_container flex border-b-2 border-[#C3C4C5] mb-10 pb-10">
            <div className="w-[350px] h-[350px] bg-white flex flex-col justify-center mr-10 drop-shadow-[0_10px_20px_-12px_rgba(0,0,0,0.10)]">
              <img src={product.image} alt="" />
            </div>
            <div className="w-full">
              <div className="border-b-2 border-[#C3C4C5] pb-[30px]">
                <h3 className="text-[32px] text-[#001931] font-bold">
                  {product.title}
                </h3>
                <div className="text-[20px]">
                  <p className="inline-block text-[#627382]"> Developed by</p>{" "}
                  <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2]  bg-clip-text text-transparent">
                    {product.companyName}
                  </span>
                </div>
              </div>
              <div className="flex items-center mt-[30px]">
                <div>
                  <img className="w-[40px] h-[40px]" src={downloadImg} alt="" />
                  <p className="text-[#001931] my-2">Downloads</p>
                  <span className="text-[40px] text-[#001931] font-extrabold">
                    {product.downloads}
                  </span>
                </div>
                <div className="mx-10">
                  <img className="w-[40px] h-[40px]" src={ratingImg} alt="" />
                  <p className="text-[#001931] my-2">Average Ratings</p>
                  <span className="text-[40px] text-[#001931] font-extrabold">
                    {product.ratingAvg}
                  </span>
                </div>
                <div>
                  <img className="w-[40px] h-[40px]" src={reviewImg} alt="" />
                  <p className="text-[#001931] my-2">Total Reviews</p>
                  <span className="text-[40px] text-[#001931] font-extrabold">
                    {product.reviews}
                  </span>
                </div>
              </div>
              <div>
                <button className="btn mt-[30px] bg-[#00D390] text-[20px] text-white font-semibold py-[25px]">
                  Install Now
                  <span>
                    ({product.size}
                    MB
                  </span>
                  )
                </button>
              </div>
            </div>
          </div>
          <RatingsChart product={product}></RatingsChart>
        </section>
      }
    </>
  );
};

export default AppsDetails;
