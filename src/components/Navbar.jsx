import React from "react";
import { NavLink } from "react-router-dom"; // import NavLink
import logo from "../assets/image.png";

const Navbar = () => {
  return (
    <div className="md:w-full py-3 text-[13px] border-b bg-red-400 border-gray-200 cursor-pointer mt-2">
      <div className="w-[358px] md:w-[1248px] flex justify-between mx-auto">
        {/* Left side: Logo + Nav */}
        <div className="flex justify-center items-center gap-2">
          <img src={logo} alt="logo" width={40} height={40} className="mr-10" />

          {/* Navigation Links */}
          <div className="hidden md:flex gap-3">
            <NavLink
              to="/"
              className="bg-[#F1F1F3] text-[13px] py-2 px-3 rounded-md"
            >
              Home
            </NavLink>
            <NavLink
              to="/course"
              className="text-[13px] py-2 px-3 rounded-md"
            >
              Course
            </NavLink>
            <NavLink
              to="/about"
              className="text-[13px] py-2 px-3 rounded-md"
            >
              About Us
            </NavLink>
            <NavLink
              to="/pricing"
              className="text-[13px] py-2 px-3 rounded-md"
            >
              Pricing
            </NavLink>
            <NavLink
              to="/contact"
              className="text-[13px] py-2 px-3 rounded-md"
            >
              Contact
            </NavLink>
          </div>
        </div>

        {/* Right side: Auth buttons */}
        <div className="flex gap-2">
          <NavLink
            to="/signup"
            className="py-[9px] px-[19px] cursor-pointer rounded-md hover:bg-gray-100"
          >
            Sign Up
          </NavLink>
          <NavLink
            to="/login"
            className="bg-[#FF9500] py-[9px] px-[19px] rounded-md text-white cursor-pointer hover:bg-[#e68600]"
          >
            Login
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
