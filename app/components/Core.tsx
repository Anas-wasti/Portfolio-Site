import { cards } from "@/data";
import React from "react";
import { FaRegCircle } from "react-icons/fa";

const Core = () => {
  return (
    <div className="bg-white">
      {/* Heading */}
      <div className="flex flex-col sm:flex-row items-center justify-center pt-10 font-semibold text-[28px] gap-2 sm:gap-3 text-center">
        <h2 className="text-4xl text-black">Core</h2>
        <span className="text-primary text-4xl">Strengths</span>
      </div>

      <p className="text-center text-gray-700 text-[18px] sm:text-[20px] mt-2 px-4 mb-5">
        The key areas where I excel and bring the most value to projects
      </p>

      {/* Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-4 sm:px-6 md:px-16 gap-y-6 ">
        {cards.map((card, index) => (
          <div
            key={index}
            className="p-5 h-auto w-full lg:max-w-[350px] my-4 border border-primary/10 rounded-2xl hover:border-primary mx-auto hover:scale-103 hover:shadow-2xl duration-300 hover:-translate-y-2 group cursor-pointer"
          >
            {/* Title + Icon */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 text-center ">
              <h2 className="text-2xl font-bold text-black">{card.title}</h2>
              <div className="flex justify-center items-center w-[70px] h-[70px] bg-gray-200 rounded-2xl text-black group-hover:shadow-2xl group-hover:bg-primary/25 group-hover:-translate-y-1 group-hover:duration-100">
                {card.icon}
              </div>
            </div>

            {/* Experience */}
            <div className="flex flex-col items-center sm:items-start sm:pl-[40px] pt-2">
              <span className="text-primary text-3xl">{card.experience}</span>
              <p className="pt-1 text-black">Experience</p>
            </div>

            {/* Description */}
            <p className="text-center text-[18px] pt-4 px-2 text-black">
              {card.description}
            </p>

            {/* Points */}
            {card.points.map((item, i) => (
              <div key={i} className="flex items-start gap-3 mt-[16px] px-2">
                <FaRegCircle className="text-primary mt-1" />
                <p className="text-black">{item}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Core;
