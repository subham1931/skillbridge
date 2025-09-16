import React from "react";
import zapier from "../assets/zapier.png";
import spotify from "../assets/spotify.png";
import zoom from "../assets/zoom.png";
import amazon from "../assets/amazon.png";
import adobe from "../assets/adobe.png";
import netflix from "../assets/netflix.png";

const Brands = () => {
  return (
    <div className="w-[90%] md:w-[1227px] bg-[#FCFCFD] mx-auto shadow rounded-lg md:my-10">
      <div className="grid grid-cols-3 md:grid-cols-6 divide-x divide-gray-200">
        {/* Always visible */}
        <div className="flex justify-center items-center py-3">
          <img src={zapier} alt="Zapier" className="m-4 w-[56px] h-[24px]" />
        </div>
        <div className="flex justify-center items-center py-3">
          <img src={spotify} alt="Spotify" className="m-4 w-[56px] h-[24px]" />
        </div>
        <div className="flex justify-center items-center py-3">
          <img src={zoom} alt="Zoom" className="m-4 w-[56px] h-[24px]" />
        </div>

        {/* Hidden on small, visible from md */}
        <div className="hidden md:flex justify-center items-center py-3">
          <img src={amazon} alt="Amazon" className="m-4 w-[56px] h-[24px]" />
        </div>
        <div className="hidden md:flex justify-center items-center py-3">
          <img src={adobe} alt="Adobe" className="m-4 w-[56px] h-[24px]" />
        </div>
        <div className="hidden md:flex justify-center items-center py-3">
          <img src={netflix} alt="Netflix" className="m-4 w-[56px] h-[24px]" />
        </div>
      </div>
    </div>
  );
};

export default Brands;
