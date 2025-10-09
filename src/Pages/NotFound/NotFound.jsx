import React from "react";
import notFoundImg from "/App-Error.png"
import { Link } from 'react-router';

const NotFound = () => {
  return (
    <div className="my_container flex flex-col items-center my-16">
      <img src={notFoundImg} alt="" />
      <div className="text-center mt-4">
        <h2 className="text-3xl sm:text-5xl font-semibold text-[#001931] mb-2">
          OPPS!! APP NOT FOUND
        </h2>
        <p className="text-[16px] sm:text-[20px] text-[#627382] mb-4">
          The App you are requesting is not found on our system.  please try another apps
        </p>
        <button className="btn  bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white">
          <Link to="/">Go Back!</Link>
        </button>
      </div>
    </div>
  );
};

export default NotFound;
