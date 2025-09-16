import React from "react";
import HeroIcon from "../assets/HeroIcon.png";

const HeroSection = () => {
  return (
    <div className="flex flex-col justify-center items-center py-20 md:py-14 gap-8">
      <div className="bg-[#FCFCFD] flex justify-center items-center md:text-3xl font-bold p-2 rounded-md gap-2 shadow">
        <img src={HeroIcon} alt="" />
        <p className="text-[#FF9500]">Unlock</p>
        <p className="">Your Creative Potential</p>
      </div>

      <div className="w-[270px] md:w-full flex flex-col justify-center md:items-center gap-2 text-center">
        <p className="text-2xl font-bold ">
          With Online Design and Development Courses.
        </p>
        <p className="text-sm ">
          Learn from Industry Experts and Enhance Your Skills
        </p>
      </div>

      <div className="flex gap-4 ">
        <button className="bg-[#FF9500] text-white text-[15px] px-6 py-4 md:p-3 rounded-md shadow cursor-pointer">
          Explore Courses
        </button>
        <button className="bg-[#FCFCFD] text-[15px] px-6 py-4 md:p-3 rounded-md shadow cursor-pointer">
          View Pricing
        </button>
      </div>
    </div>
  );
};

export default HeroSection;
