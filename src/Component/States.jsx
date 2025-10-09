import React from "react";

const States = () => {
  return (
    <section className=" bg-gradient-to-r from-[#632EE3] to-[#9F62F2] py-20">
      <div className="my_container">
        <h2 className="text-center text-[26px] md:text-5xl font-bold text-white mb-10">
          Trusted by Millions, Built for You
        </h2>
        <div className="grid grid-cols-3 text-center text-white">
          <div>
            <p className="text-[14px] sm:text-[16px]">Total Downloads</p>
            <h3 className="text-[26px] font-bold sm:text-3xl md:text-5xl md:font-extrabold my-2">
              29.6M
            </h3>
            <p className="text-[14px] sm:text-[16px]">
              21% more than last month
            </p>
          </div>
          <div>
            <p className="text-[14px] sm:text-[16px]">Total Reviews</p>
            <h3 className="text-[26px] font-bold sm:text-3xl  md:text-5xl md:font-extrabold my-2">
              906K
            </h3>
            <p className="text-[14px] sm:text-[16px]">
              46% more than last month
            </p>
          </div>
          <div>
            <p className="text-[14px] sm:text-[16px]">Active Apps</p>
            <h3 className="text-[26px] font-bold sm:text-3xl  md:text-5xl md:font-extrabold my-2">
              132+
            </h3>
            <p className="text-[14px] sm:text-[16px]">31 more will Launch</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default States;
