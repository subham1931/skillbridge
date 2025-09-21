import React from "react";
import logo from "../assets/image.png";
import { IoMail } from "react-icons/io5";

import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";

const icon = [
  { id: "1", icon: <FaFacebook  size={23}/> },
  { id: "2", icon: <FaTwitter  size={23}/> },
  { id: "2", icon: <FaLinkedin  size={23}/> },
];

const Footer = () => {
  return (
    <div className="md:w-full py-3 bg-white text-[15px] cursor-pointer">
      <div className="w-[358px] md:w-[1248px] mx-auto ">
        <div className="flex flex-col md:flex-row gap-5 justify-between border-b border-gray-200 py-10">
          {" "}
          <div className="flex flex-col gap-3">
            <img src={logo} alt="" width={40} height={40} />
            <p>hello@skillbridge.com</p>
            <p>hello@skillbridge.com</p>
            <p>hello@skillbridge.com</p>
          </div>
          <div className="flex gap-20">
            <div className="">
              <p className="font-bold mb-2 text-lg">Home</p>
              <p>Benifits</p>
              <p>Our Courses</p>
              <p>Our Testimonials</p>
              <p>Our FAQ</p>
            </div>
            <div className="">
              <p className="font-bold mb-2 text-lg">About us</p>
              <p>Benifits</p>
              <p>Our Courses</p>
              <p>Our Testimonials</p>
              <p>Our FAQ</p>
            </div>
          </div>
          <div className="flex flex-col justify-center items-start gap-3">
            <h1 className="font-bold text-lg">Social Profiles</h1>
            <div className="flex gap-2">
              {icon.map((i) => (
                <button className="bg-gray-100 p-2 rounded-md">{i.icon}</button>
              ))}
            </div>
          </div>
        </div>

        <div className=" flex items-center justify-center p-5 ">
          <p>@2025 Skillbridg. All right reserved</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
