import React from "react";
import { Link, NavLink, useLocation } from "react-router";
import logo from "/logo.png";
import gitlogo from "/githublogo.svg";

const navActive = ({ isActive }) => {
  const baseSytle = "relative group ";
  const activeClass = isActive
    ? `bg-gradient-to-r
            from-[#632EE3] to-[#9F62F2]  bg-clip-text text-transparent`
    : `text-black hover:bg-gradient-to-r
            hover:from-[#632EE3] hover:to-[#9F62F2]  hover:bg-clip-text hover:text-transparent`;
  return `${baseSytle} ${activeClass}`;
};
const Navigation = () => {
  const location = useLocation();
  return (
    <div className="my_container navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li className="mr-3 font-semibold">
              <NavLink className={navActive} to={"/"}>
                Home
                <span className="w-full h-0.5 absolute bottom-0 left-0 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] opacity-0 group-hover:opacity-100"></span>
              </NavLink>
            </li>
            <li className="mr-3 font-semibold text-black  group relative">
              <NavLink className={navActive} to={"/Apps"}>
                Apps
              </NavLink>
              <span className="w-full h-0.5 absolute bottom-0 left-0 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] opacity-0 group-hover:opacity-100"></span>
            </li>
            <li
              className="mr-3 font-semibold text-black hover:bg-gradient-to-r
            hover:from-[#632EE3] hover:to-[#9F62F2]  hover:bg-clip-text hover:text-transparent group relative"
            >
              <NavLink className={navActive} to={"/InstalledApp"}>
                Installation
              </NavLink>
              <span className="w-full h-0.5 absolute bottom-0 left-0 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] opacity-0 group-hover:opacity-100"></span>
            </li>
          </ul>
        </div>
        <div className="flex items-center">
          <img className="w-[40px] h-[40px] mr-2" src={logo} alt="" />
          <NavLink
            className="font-bold bg-gradient-to-r
            from-[#632EE3] to-[#9F62F2]  bg-clip-text text-transparent"
            to={"/"}
          >
            AppVerse
          </NavLink>
        </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu-horizontal px-1">
          <li className="mr-3 font-semibold relative">
            <NavLink className={navActive} to={"/"}>
              Home
            </NavLink>
            <span
              className={`absolute left-0 bottom-0 w-full h-[2px] bg-gradient-to-r from-[#632EE3] to-[#9F62F2] transition-all duration-300
        ${
          location.pathname === "/"
            ? "opacity-100"
            : "opacity-0 group-hover:opacity-100"
        }`}
            ></span>
          </li>
          <li className="mr-3 font-semibold text-black  group relative">
            <NavLink className={navActive} to={"/Apps"}>
              Apps
            </NavLink>
               <span
              className={`absolute left-0 bottom-0 w-full h-[2px] bg-gradient-to-r from-[#632EE3] to-[#9F62F2] transition-all duration-300
        ${
          location.pathname === "/Apps"
            ? "opacity-100"
            : "opacity-0 group-hover:opacity-100"
        }`}
            ></span>
          </li>
          <li
            className="mr-3 font-semibold text-black hover:bg-gradient-to-r
            hover:from-[#632EE3] hover:to-[#9F62F2]  hover:bg-clip-text hover:text-transparent group relative"
          >
            <NavLink className={navActive} to={"/InstalledApp"}>
              Installation
            </NavLink>
               <span
              className={`absolute left-0 bottom-0 w-full h-[2px] bg-gradient-to-r from-[#632EE3] to-[#9F62F2] transition-all duration-300
        ${
          location.pathname === "/InstalledApp"
            ? "opacity-100"
            : "opacity-0 group-hover:opacity-100"
        }`}
            ></span>
          </li>
        </ul>
      </div>
      <div className="navbar-end">
        <a
          href="https://github.com/us-raju"
          target="_blank"
          className="btn font-semibold bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white"
        >
          <img className="w-[20px] h-[20px]" src={gitlogo} alt="" />
          Contribute
        </a>
      </div>
    </div>
  );
};

export default Navigation;
