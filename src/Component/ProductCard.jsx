import React from "react";
import downloadsImg from "/icon-downloads.png";
import ratingImg from "/icon-ratings.png";
import { Link } from "react-router";
const ProductCard = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`}>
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
              <img className="w-[16px] h-[16px]" src={downloadsImg} alt="" />
              <span>{product.downloads}</span>
            </div>
            <div className="badge bg-[#FFF0E1] text-[#FF8811]">
              <img className="w-[16px] h-[16px]" src={ratingImg} alt="" />
              <span>{product.ratingAvg}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
