import React from "react";
import banner from "../assets/courseBanner.png";

const cards = [
  {
    id: 1,
    title: "Flexible Learning Schedule",
    description:
      "Fit your coursework around your existing commitments and obligations.",
  },
  {
    id: 2,
    title: "Expert Instructors",
    description: "Learn from professionals with years of industry experience.",
  },
  {
    id: 3,
    title: "Practical Projects",
    description: "Gain hands-on experience by working on real-world projects.",
  },
  {
    id: 4,
    title: "Career Support",
    description:
      "Receive guidance and resources to help you land your dream job.",
  },
  {
    id: 5,
    title: "Community Access",
    description:
      "Join a network of learners and professionals for collaboration.",
  },
  {
    id: 6,
    title: "Certification",
    description:
      "Earn recognized certificates to showcase your skills and achievements.",
  },
];

const OurCourse = () => {
  return (
    <div className="py-20">
      <h1 className="text-3xl font-bold">Our Course</h1>
      <div className="flex md:flex-row flex-col justify-between items-start md:items-center gap-5 mt-10">
        <p className="flex-1 ">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestias
          eaque deserunt accusamus maxime in nihil earum ducimus commodi corrupti
          ut dolorem labore qui odit possimus, cumque iure voluptatibus
          laboriosam consequuntur!
        </p>
        <button className="bg-white cursor-pointer text-black py-2 px-4 rounded shadow">
          View all
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
        {/* First 4 cards → always visible */}
        {cards.slice(0, 4).map((card) => (
          <div
            key={card.id}
            className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col w-full p-5"
          >
            {/* Image */}
            <div className="h-40 w-full">
              <img
                src={banner}
                alt={card.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Card Content */}
            <div className="py-5 flex flex-col flex-1 justify-center items-start">
              <div className="flex justify-between items-center w-full mb-2 text-[12px] ">
                <div className="flex gap-2">
                  <span className="border border-gray-300 text-gray-500 rounded-md p-1 px-2">
                    4 Weeks
                  </span>
                  <span className="border border-gray-300 text-gray-500 rounded-md p-1 px-2">
                    Beginner
                  </span>
                </div>
                <p className="font-bold text-gray-600">Subham Nayak</p>
              </div>

              <h1 className="text-lg font-bold mb-2">{card.title}</h1>
              <p className="text-sm text-gray-500 flex-1">{card.description}</p>

              <button className="w-full mt-4 bg-gray-100 cursor-pointer text-black text-sm px-4 py-2 rounded-lg shadow-sm transition">
                Get it Now
              </button>
            </div>
          </div>
        ))}

        {/* Last 2 cards → hidden on small, shown on md+ */}
        {cards.slice(4).map((card) => (
          <div
            key={card.id}
            className="hidden md:flex bg-white rounded-xl shadow-md overflow-hidden flex-col w-full p-10"
          >
            {/* Image */}
            <div className="h-40 w-full">
              <img
                src={banner}
                alt={card.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Card Content */}
            <div className="py-5 flex flex-col flex-1 justify-center items-start">
              <div className="flex justify-between items-center w-full mb-2 text-[12px] ">
                <div className="flex gap-2">
                  <span className="border border-gray-300 text-gray-500 rounded-md p-1 px-2">
                    4 Weeks
                  </span>
                  <span className="border border-gray-300 text-gray-500 rounded-md p-1 px-2">
                    Beginner
                  </span>
                </div>
                <p className="font-bold text-gray-600">Subham Nayak</p>
              </div>

              <h1 className="text-lg font-bold mb-2">{card.title}</h1>
              <p className="text-sm text-gray-500 flex-1">{card.description}</p>

              <button className="w-full mt-4 bg-gray-100 cursor-pointer text-black text-sm px-4 py-2 rounded-lg shadow-sm transition">
                Get it Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurCourse;
