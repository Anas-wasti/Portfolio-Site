"use client";
import React, { useState } from "react";
import { careerTimeline } from "../../../data";
import { FaArrowLeft } from "react-icons/fa";

const CareerTimeline = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="px-4 sm:px-6 md:px-10 bg-white" id="experience">
      {/* Heading */}
      <div className="flex items-center justify-center pt-14 sm:pt-20 text-2xl sm:text-3xl font-semibold">
        <h3 className="text-black text-center">
          Career <span>Timeline</span>
        </h3>
      </div>

      <br />

      <p className="flex text-center justify-center text-base sm:text-lg px-2 sm:px-0 text-gray-900">
        Started as a MERN stack developer and grew into full-stack expertise
        across <br className="hidden sm:block" />
        ride-hailing, healthcare, e-commerce, and streaming industries. Worked
        with <br className="hidden sm:block" />
        startups and enterprise teams on both product and project-based
        solutions.
      </p>

      <br />

      {/* Timeline */}
      {careerTimeline.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div
            key={index}
            className="flex flex-col sm:flex-row group w-full sm:w-[80%] mx-auto mt-6"
          >
            {/* Timeline line */}
            <div className="ml-4 sm:ml-12 flex sm:block -mb-2">
              <div className="border-5 h-4 w-4 border-primary rounded-full hidden sm:block" />
              <div className="hidden sm:block h-full w-1 bg-primary ml-1.5" />
            </div>

            {/* Card */}
            <div
              className="ml-0 sm:ml-10 mt-4 sm:mt-0 justify-center group-hover:shadow-2xl
              w-full h-auto mb-5 border-gray-50 
              border border-primary/5 hover:border-primary border-2 rounded-xl
              hover:shadow-2xl duration-600 hover:scale-103 transition-all ease-out
              p-[20px] pt-6 sm:pt-8 group cursor-pointer px-6"
              onClick={() => setOpenIndex(isOpen ? null : index)}
            >
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="w-full sm:w-[50%]">
                  <h2 className="sm:text-3xl font-semibold text-[24px] transition-colors duration-300 group-hover:text-primary text-black">
                    {item.role}
                  </h2>

                  <a
                    href="#"
                    className="text-primary font-semibold text-[18px] sm:text-[20px] hover:border-b-2"
                  >
                    {item.company}
                  </a>
                </div>

                <div className="w-full sm:w-[50%] flex sm:justify-end">
                  <div className="flex font-semibold text-sm sm:text-lg items-center justify-center rounded-3xl bg-primary text-white p-4 sm:p-5 h-[40px] w-full sm:w-[250px]">
                    {item.duration}
                  </div>
                </div>
              </div>

              <br />

              {/* Content */}
              {isOpen ? (
                <>
                  <div className="ml-2">
                    <h2 className="text-[18px] sm:text-[20px] font-semibold mb-4 text-black">
                      Key Responsibilities:
                    </h2>

                    {item.responsibilities.map((res, i) => (
                      <div key={i} className="flex gap-3 items-start mb-4">
                        <div className="p-1.5 border-2 mt-1 border-primary rounded-full" />
                        <p className="text-gray-900 text-[16px] sm:text-[18px]">
                          {res}
                        </p>
                      </div>
                    ))}
                  </div>

                  <br />

                  <h2 className="text-[18px] sm:text-[20px] font-semibold px-2 text-black">
                    Technologies Used:
                  </h2>

                  <br />

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 px-2">
                    {item.skills.map((skill, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 h-[50px] px-3 rounded-xl cursor-pointer
                        transition-all duration-400 hover:scale-105 hover:shadow-xl bg-primary/60"
                      >
                        <div className="h-9 w-9 rounded-full flex items-center justify-center">
                          <img
                            src={skill.img}
                            alt={skill.name}
                            className="h-8 w-8 object-contain rounded-full"
                          />
                        </div>
                        <h6 className="text-black font-bold text-sm sm:text-base hover:text-primary">
                          {skill.name}
                        </h6>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <p className="text-[16px] sm:text-[20px] text-gray-900">
                  {item.summary}
                </p>
              )}

              <br />

              <div className="flex items-center gap-2 text-sm sm:text-base">
                <div className="text-primary px-2">Tap to see overview</div>
                <FaArrowLeft className="text-primary" size={12} />
              </div>

              <div className="flex items-center gap-3 px-2 pt-[20px] pb-[10px]">
                <h2 className="h-2 w-2 bg-primary rounded-full"></h2>
                <h2 className="h-2 w-2 bg-primary/65 rounded-full"></h2>
                <h2 className="h-2 w-2 bg-primary/40 rounded-full"></h2>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CareerTimeline;
