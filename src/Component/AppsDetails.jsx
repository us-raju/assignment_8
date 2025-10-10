import React, { useEffect, useState } from "react";
import useProducts from "../hooks/useProduct";
import { useParams } from "react-router";
import downloadImg from "/icon-downloads.png";
import ratingImg from "/icon-ratings.png";
import reviewImg from "/icon-review.png";
import RatingsChart from "../charts/RatingsChart";
 import { ToastContainer, toast } from 'react-toastify';

const AppsDetails = () => {
  const { id } = useParams();
  const [products] = useProducts();
  const [isInstalled, setIsInstalled] = useState(false);
  const product = products.find((p) => p.id === Number(id));

  useEffect(() => {
    if (!product) return;
    const store = localStorage.getItem("install");
    if (store) {
      const parshed = JSON.parse(store);
      const found = parshed.some((p) => p.id === product.id);
      setIsInstalled(found);
    }
  }, [product]);

  const handelInstalled = () => {
    try {
      const store = localStorage.getItem("install");
      let existingData = [];
      if (store) {
        const parshed = JSON.parse(store);
        existingData = Array.isArray(parshed) ? parshed : [];
      }

      const updateData = [...existingData, product];
      localStorage.setItem("install", JSON.stringify(updateData));
      setIsInstalled(true);
      toast(`${product.title} install successfully!`)  
    } catch {
      localStorage.setItem("install", JSON.stringify([product]));
      setIsInstalled(true);
    }
  };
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
        <section className="mt-10 md:mt-20 mb-20">
          <div className="my_container flex flex-col md:flex-row mb-10">
            <div className="md:ml-10  mx-5 md:mx-0 bg-white flex flex-row md:flex-col justify-center md:mr-10 drop-shadow-[0_10px_20px_-12px_rgba(0,0,0,0.10)]">
              <img
                className="w-48 h-48 md:w-[350px] md:h-[350px]"
                src={product.image}
                alt=""
              />
            </div>
            <div className="mt-2 md:mt-0 mx-5 md:mx-0">
              <div className="border-b-2 border-[#C3C4C5] pb-[30px]">
                <h3 className="text-[26px] md:text-[32px] text-[#001931] font-bold">
                  {product.title}
                </h3>
                <div className="text-[16px] md:text-[20px]">
                  <p className="inline-block text-[#627382]"> Developed by</p>{" "}
                  <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2]  bg-clip-text text-transparent">
                    {product.companyName}
                  </span>
                </div>
              </div>
              <div className="flex items-center mt-[30px] border-b-2 border-[#C3C4C5] pb-10">
                <div>
                  <img
                    className="w-[25px] md:w-[40px] h-[25px] md:h-[40px]"
                    src={downloadImg}
                    alt=""
                  />
                  <p className="text-[#001931] my-2 text-[14px] md:text-[16px]">
                    Downloads
                  </p>
                  <span className="text-[26px] md:text-[40px] text-[#001931] font-extrabold">
                    {product.downloads}
                  </span>
                </div>
                <div className="mx-5 md:mx-10">
                  <img
                    className="w-[25px] md:w-[40px] h-[25px] md:h-[40px]"
                    src={ratingImg}
                    alt=""
                  />
                  <p className="text-[#001931] my-2 text-[14px] md:text-[16px]">
                    Average Ratings
                  </p>
                  <span className="text-[26px] md:text-[40px] text-[#001931] font-extrabold">
                    {product.ratingAvg}
                  </span>
                </div>
                <div>
                  <img
                    className="w-[25px] md:w-[40px] h-[25px] md:h-[40px]"
                    src={reviewImg}
                    alt=""
                  />
                  <p className="text-[#001931] my-2 text-[14px] md:text-[16px]">
                    Total Reviews
                  </p>
                  <span className="text-[26px] md:text-[40px] text-[#001931] font-extrabold">
                    {product.reviews}
                  </span>
                </div>
              </div>
              <div>
                <button
                  onClick={handelInstalled}
                  disabled={isInstalled}
                  className="btn mt-[20px] md:mt-[30px] bg-[#00D390] text-[16px] md:text-[20px] text-white font-semibold py-[25px]"
                >
                  {isInstalled ? (
                    "Installed"
                  ) : (
                    <>
                      Install Now
                      <span>
                        ({product.size}
                        MB)
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
          <RatingsChart product={product}></RatingsChart>
          <ToastContainer></ToastContainer>
        </section>
      }
    </>
  );
};

export default AppsDetails;
