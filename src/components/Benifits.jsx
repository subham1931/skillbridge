import React from "react";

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
    description: "Receive guidance and resources to help you land your dream job.",
  },
  {
    id: 5,
    title: "Community Access",
    description: "Join a network of learners and professionals for collaboration.",
  },
  {
    id: 6,
    title: "Certification",
    description: "Earn recognized certificates to showcase your skills and achievements.",
  },
];

const Benifits = () => {
  return (
    <div className="py-20">
      <h1 className="text-3xl font-bold">Benefits</h1>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-5 mt-10">
        <p className="flex-1 ">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestias
          eaque deserunt accusamus maxime in nihil earum ducimus commodi
          corrupti ut dolorem labore qui odit possimus, cumque iure voluptatibus
          laboriosam consequuntur!
        </p>
        <button className="bg-blue-500 text-white py-2 px-4 rounded">
          View all
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
        {/* Show first 4 cards on small screens */}
        {cards.slice(0, 4).map((card, index) => (
          <div
            key={card.id}
            className="bg-white rounded-lg shadow-sm w-full p-10 flex flex-col"
          >
            <p className="flex justify-end font-extrabold text-5xl">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h1 className="text-lg font-bold">{card.title}</h1>
            <p className="text-sm text-gray-500">{card.description}</p>
            <button className="ml-auto mt-4 bg-blue-500 text-white px-4 py-2 rounded">
              arrow
            </button>
          </div>
        ))}

        {/* Show remaining 2 only on md+ screens */}
        {cards.slice(4).map((card, index) => (
          <div
            key={card.id}
            className="hidden md:flex bg-white rounded-lg shadow-sm w-full p-10 flex-col"
          >
            <p className="flex justify-end font-extrabold text-5xl">
              {String(index + 5).padStart(2, "0")}
            </p>
            <h1 className="text-lg font-bold">{card.title}</h1>
            <p className="text-sm text-gray-500">{card.description}</p>
            <button className="ml-auto mt-4 bg-blue-500 text-white px-4 py-2 rounded">
              arrow
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Benifits;
