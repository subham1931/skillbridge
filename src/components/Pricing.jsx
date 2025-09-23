import React from "react";

const Pricing = () => {
  return (
    <div className="py-20">
      <h1 className="text-3xl font-bold">Our Pricing</h1>
      <div className="flex md:flex-row flex-col justify-between items-start md:items-center gap-5 mt-3">
        <p className="md:w-2/3 text-sm text-gray-500">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestias
          eaque deserunt accusamus maxime in nihil earum ducimus commodi
          corrupti ut dolorem labore qui odit possimus, cumque iure voluptatibus
          laboriosam consequuntur!
        </p>
        <div className="bg-white p-3 rounded-md">
          <button className="bg-[#FF9500] cursor-pointer text-black py-2 px-4 rounded">
            Monthly
          </button>
          <button className=" cursor-pointer text-black py-2 px-4 rounded ml-2">
            Yearly
          </button>
        </div>
      </div>

      <div className="md:bg-white  md:p-10 mt-5 rounded-lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Card 1 */}
          <div className="bg-gray-100 p-7 flex-1 justify-center items-center rounded-lg">
            <div className="flex flex-col gap-10">
              <div className="bg-amber-300 flex justify-center items-center py-2">
                <p>Free plan</p>
              </div>
              <div>
                <p className="text-5xl text-center">$0/month</p>
              </div>

              <div className="bg-white flex flex-col justify-center items-center gap-3 rounded-lg">
                <h1 className="mt-10">Available Features</h1>
                {Array(7)
                  .fill("Access to selected free courses")
                  .map((text, i) => (
                    <div
                      key={i}
                      className="border border-gray-200 p-2 rounded-md text-sm text-gray-400"
                    >
                      <p>{text}</p>
                    </div>
                  ))}
                <button className="bg-[#FF9500] rounded-b-md w-full py-3 text-white">
                  Get Started
                </button>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-gray-100 p-7 flex-1 justify-center items-center rounded-lg">
            <div className="flex flex-col gap-10">
              <div className="bg-amber-300 flex justify-center items-center py-2">
                <p>Free plan</p>
              </div>
              <div>
                <p className="text-5xl text-center">$0/month</p>
              </div>

              <div className="bg-white flex flex-col justify-center items-center gap-3 rounded-lg">
                <h1 className="mt-10">Available Features</h1>
                {Array(7)
                  .fill("Access to selected free courses")
                  .map((text, i) => (
                    <div
                      key={i}
                      className="border border-gray-200 p-2 rounded-md text-sm text-gray-400"
                    >
                      <p>{text}</p>
                    </div>
                  ))}
                <button className="bg-[#FF9500] rounded-b-md w-full py-3 text-white">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
