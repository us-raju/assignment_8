import React from "react";
import PlyastoreLogo from "/playstore.png";
import appstoreLogo from "/appstore.png";
import heroImg from "/hero.png"
const Banner = () => {
  return (
    <>
      <div className="text-center mt-20">
        <h1 className="w-[597px] text-7xl text-[#001931] font-bold m-auto">
          We Build{" "}
          <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
            Productive
          </span>{" "}
          Apps
        </h1>
        <p className="text-[20px] text-[#627382] w-[900px] mt-4 m-auto">
          At HERO.IO , we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting.Our goal is to turn your ideas
          into digital experiences that truly make an impact.
        </p>
        <div className="flex items-center justify-center my-10">
          <button className="btn mr-4">
            <a className="flex items-center text-[20px] text-[#001931] font-semibold" href="https://play.google.com/store/apps?hl=en" target="_blank">
              <img className="mr-3" src={PlyastoreLogo} alt="" />
              Google Play
            </a>
          </button>
          <button className="btn">
            <a className="flex items-center text-[20px] text-[#001931] font-semibold" href="https://www.apple.com/app-store/" target="_blank">
              <img className="mr-3" src={appstoreLogo} alt="" />
              Google Play
            </a>
          </button>
        </div>
      </div>
      <div className="m-auto">
        <img src={heroImg} alt="" />
      </div>
    </>
  );
};

export default Banner;
