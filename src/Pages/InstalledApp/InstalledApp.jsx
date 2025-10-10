import React, { useEffect, useState } from "react";
import downloadImg from "/icon-downloads.png";
import ratingImg from "/icon-ratings.png";
import { toast,ToastContainer } from "react-toastify";
const InstalledApp = () => {
  const [installed, setInstalled] = useState([]);
  const [sortOrder, setSortOrder] = useState("none");
  useEffect(() => {
    const installedList = JSON.parse(localStorage.getItem("install"));
    if (installedList) setInstalled(installedList);
  }, []);
  const sortedItem = (
    () => {
    if (sortOrder === "price-desc") {
      return [...installed].sort((a, b) => b.size - a.size);
    } else if (sortOrder === "price-asc") {
      return [...installed].sort((a, b) => a.size - b.size);
    }else{
      return installed
    }
  }
  )()

  const handleUninstall = (id)=>{
     const existingData = JSON.parse(localStorage.getItem("install"));
     const product = existingData.find((p=>p.id === id));
     let updateData = existingData.filter(p=>p.id !== id)
     setInstalled(updateData)
     localStorage.setItem("install", JSON.stringify(updateData))
     toast(`${product.title} Uninstall successfully!`)
  }
  return (
    <>
      <section className="mb-20">
        <div className="my_container m-2">
          <div className="mx-2 m-auto">
            <div className="text-center mt-20 mb-10">
              <h1 className="text-[#001931] text-3xl sm:text-5xl font-bold mb-4">
                Your Installed Apps
              </h1>
              <p className="text-[#627382] text-[16px] sm:text-[20px]">
                Explore All Trending Apps on the Market developed by us
              </p>
            </div>
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center sm:text-2xl font-semibold text-[#001931]">
                <span className="mr-1">{sortedItem.length}</span>
                <h3> Apps Found</h3>
              </div>
              <fieldset className="fieldset">
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="select"
                >
                  <option value="none">Select By Size</option>
                  <option value="price-desc">High to Low</option>
                  <option value="price-asc">Low to High</option>
                </select>
              </fieldset>
            </div>
          </div>
          {sortedItem.map((p, indx) => (
            <div key={indx} className="installedAllApp">
              <div className="flex justify-between items-center p-4 bg-white rounded-[4px] mb-4">
                <div className="flex items-center">
                  <div className="w-14 h-14 sm:w-20 sm:h-20 mr-4 bg-[#D9D9D9] p-2 rounded-[8px] ">
                    <img className="w-full h-full" src={p.image} alt="" />
                  </div>
                  <div>
                    <div>
                      <h3 className="text-[16px] sm:text-[20px] text-[#001931] font-medium">
                        {p.title}
                      </h3>
                    </div>
                    <div className="flex items-center">
                      <div className="flex items-center">
                        <img
                          className="w-[16px] h-[16px] mr-1"
                          src={downloadImg}
                          alt=""
                        />{" "}
                        <span className="font-medium text-[#00D390]">
                          {p.downloads}
                        </span>
                      </div>
                      <div className="flex items-center mx-4">
                        <img
                          className="w-[16px] h-[16px] mr-1"
                          src={ratingImg}
                          alt=""
                        />{" "}
                        <span className="font-medium text-[#FF8811]">
                          {p.ratingAvg}
                        </span>
                      </div>
                      <div className="text-[#627382]">
                        <span className="mr-1">{p.size}</span>MB<p></p>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <button onClick={()=>handleUninstall(p.id)} className="btn btn-success text-white">
                    Uninstall
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <ToastContainer></ToastContainer>
      </section>
    </>
  );
};

export default InstalledApp;
