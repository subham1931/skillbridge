import React from "react";
import user from "../assets/user2.png";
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
const Testomonials = () => {
  return (
    <div className="py-20">
      <h1 className="text-3xl font-bold">Our Testimonials</h1>
      <div className="flex md:flex-row flex-col justify-between items-start md:items-center gap-5 mt-10">
        <p className="flex-1 ">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestias
          eaque deserunt accusamus maxime in nihil earum ducimus commodi
          corrupti ut dolorem labore qui odit possimus, cumque iure voluptatibus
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
            className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col w-full px-7 divide-y divide-gray-200"
          >
            {/* Image */}
            <div className=" w-full py-5">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime
                debitis voluptate deserunt expedita officia dignissimos iste
                cupiditate in. Necessitatibus, dolores?
              </p>
            </div>

            {/* Card Content */}
            <div className="py-5 flex  flex-1 justify-center items-start">
              <div className="flex flex-1 items-center gap-2">
                <img src={user} alt="" className="w-12"/>
                <p className="text-md flex-1 font-bold">
                  {/* {card.description} */}
                  Subham nayak
                </p>
              </div>

              <button className=" mt-4 bg-gray-100 cursor-pointer text-black text-sm px-4 py-2 rounded-lg shadow-sm transition">
                Read full story
              </button>
            </div>
          </div>
        ))}

        {/* Last 2 cards → hidden on small, shown on md+ */}
       
      </div>
    </div>
  );
};

export default Testomonials;
