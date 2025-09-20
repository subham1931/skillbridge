import React, { useState } from "react";
import { GoPlus } from "react-icons/go";
import { IoMdClose } from "react-icons/io";

const data = [
  { id: 1, title: "Can I enroll in multiple courses at once ?" },
  { id: 2, title: "What kind of support can i expect from instructors?" },
  {
    id: 3,
    title:
      "Are the courses self-paced or do they have specific start and end dated?",
  },
  { id: 4, title: "Are there any prerequisities for the courses?" },
  { id: 4, title: "Can i download the course materials for offline access?" },
];

const FAQ = () => {
  const [isActive, setActive] = useState(true);

  const toggleFaq = (id) => {
    setActive(isActive === id ? null : id);
  };
return (
    <div className="bg-white w-full rounded-md p-5 mb-20">
        <div className="flex flex-col md:flex-row gap-20">
            <div className="p-10 flex flex-col items-start justify-start gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Frequently Asked Questions</h1>
                    <p className="text-sm">
                        Still you have any questions? Contact our Team via
                        support@skillbridge.com
                    </p>
                </div>
                <button className="p-2 border border-gray-300 text-sm rounded-xl">
                    See All FAQ's
                </button>
            </div>
            <div className="flex-1 flex flex-col gap-3 p- ">
                {data.map((item) => (
                    <div
                        key={item.id}
                        className={`p-4 border rounded-md cursor-pointer transition-all ${
                            isActive === item.id
                                ? "border-orange-400 bg-orange-50"
                                : "border-gray-200"
                        }`}
                        onClick={() => toggleFaq(item.id)}
                        style={{ alignSelf: "flex-start" }} // Top left corner
                    >
                        <div className="flex justify-between items-center">
                            <p className="text-sm font-medium">{item.title}</p>
                            <span
                                className={`p-2 rounded-md ${
                                    isActive === item.id
                                        ? "bg-orange-400 text-white"
                                        : "bg-orange-200"
                                }`}
                            >
                                {isActive === item.id ? <IoMdClose /> : <GoPlus />}
                            </span>
                        </div>
                        {isActive === item.id && (
                            <div className="mt-2 text-gray-600 text-sm">
                                This is the answer for: <b>{item.title}</b>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    </div>
);
};

export default FAQ;
