import React, { useState } from "react";
import user from "../assets/user2.png";
import { Link } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { IoEyeOffSharp } from "react-icons/io5";
import { IoEyeSharp } from "react-icons/io5";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  console.log(showPassword);

  return (
    <div className="w-full px-5 md:px-15">
      <div className="flex flex-col-reverse md:flex-row gap-30 md:p-5">
        <div className=" w-full flex flex-col justify-center items-center gap-8 ">
          {/* Section Header */}
          <div className=" max-w-2xl text-start">
            <h1 className="text-3xl font-medium">Students Testimonials</h1>
            <p className="text-sm text-gray-600 mt-2">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Blanditiis dolore placeat perspiciatis sed cum voluptatibus
              exercitationem officia quod? Numquam quis cum nemo exercitationem
              officiis quos suscipit dolorem impedit esse voluptatibus?
            </p>
          </div>

          {/* Testimonial Card */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col w-full px-7 divide-y divide-gray-200">
            {/* Testimonial Text */}
            <div className="w-full py-5 ">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime
                debitis voluptate deserunt expedita officia dignissimos iste
                cupiditate in. Necessitatibus, dolores?
              </p>
            </div>

            {/* Author + Action */}
            <div className="py-5 flex justify-between items-center">
              {/* Author Info */}
              <div className="flex items-center gap-2">
                <img
                  src={user}
                  alt="User profile"
                  className="w-12 h-12 rounded-full"
                />
                <p className="text-md font-bold">Subham Nayak</p>
              </div>

              {/* Action Button */}
              <button className="bg-gray-100 cursor-pointer text-black text-sm px-4 py-2 rounded-lg shadow-sm hover:bg-gray-200 transition">
                Read full story
              </button>
            </div>
          </div>
        </div>

        <div className="md:w-[70%] bg-white flex flex-col justify-center items-center p-5 md:p-10 gap-5 rounded-xl shadow">
          <div className="flex flex-col justify-center items-center my-5 gap-2">
            <h1 className="text-3xl font-bold">Sign Up</h1>
            <p className="text-center">
              Create an account to unlock exclusive features.
            </p>
          </div>

          <form action="" className="w-full flex flex-col gap-4">
            <div className="flex flex-col w-full  gap-2 ">
              <label htmlFor="fullname">Full Name</label>
              <input
                id="fullname"
                type="text"
                placeholder="Enter your Name"
                className="bg-gray-100/50 p-3 rounded-md border border-gray-300 w-full mx-auto focus:outline-gray-300"
              />
            </div>
            <div className="flex flex-col w-full  gap-2 ">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your Email"
                className="bg-gray-100/50 p-3 rounded-md border border-gray-300 w-full mx-auto focus:outline-gray-300"
              />
            </div>
            <div className="flex flex-col w-full  gap-2 relative">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your Password"
                className="bg-gray-100/50 p-3 rounded-md border border-gray-300 w-full mx-auto focus:outline-gray-300"
              />
              <button
                type="button"
                onClick={togglePassword}
                className="absolute bottom-4 right-5 cursor-pointer"
              >
                {showPassword ? (
                  <IoEyeOffSharp size={20} />
                ) : (
                  <IoEyeSharp size={20} />
                )}
              </button>
            </div>
            <Link to="/forgotPassword" className="w-full text-end cursor-pointer">Forgot Password?</Link>
            <div className="w-full flex gap-1">
              <input type="checkbox" name="" id="" />
              <span>Remember Me</span>
            </div>

            <button className="bg-[#FF9500] w-full p-2 rounded-md hover:bg-[#e68600] text-white cursor-pointer">
              Sign up
            </button>

            <div className="flex items-center w-full my-4">
              <hr className="flex-1 border-t border-gray-300" />
              <span className="px-2 text-gray-400 text-sm">or</span>
              <hr className="flex-1 border-t border-gray-300" />
            </div>

            <div className="w-full flex flex-col justify-center items-center gap-5">
              <button className="bg-gray-100/50 w-full p-2 rounded-md cursor-pointer hover:bg-gray-200 flex items-center justify-center gap-2">
                <FcGoogle className="text-2xl" />
                Signup with Google
              </button>
              <p className="text-center">
                Already have an Account? <Link to="/login">Login</Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
