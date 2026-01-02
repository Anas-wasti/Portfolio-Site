"use client";
import React, { useState } from "react";
import {
  ai,
  backend,
  cloudPlatforms,
  communication,
  gitPlatforms,
  paymentGateways,
  technologies,
  test,
} from "@/data";

import { FaCode, FaEquals } from "react-icons/fa";
import { MdOutlineStars } from "react-icons/md";
import { SlWrench } from "react-icons/sl";
import {
  FiCloud,
  FiCreditCard,
  FiGitBranch,
  FiMessageSquare,
} from "react-icons/fi";
import { GrTest } from "react-icons/gr";

const CorsValues = () => {
  const [activeTab, setActiveTab] = useState("frontend");
  const [active, setActive] = useState("");
  return (
    <>
      <div className="px-4 sm:px-6 bg-white">
        {/* Heading */}
        <div className="flex items-center justify-center pt-14 sm:pt-20 font-semibold text-[22px] sm:text-[28px] gap-3">
          <h2 className="text-black">Cors</h2>
          <span className="text-primary">Values</span>
        </div>

        {/* Values Cards */}
        <div className="flex flex-col lg:flex-row justify-center gap-6 px-2 sm:px-6 py-10 sm:py-12">
          {[1, 2, 3].map((_, i) => (
            <div
              key={i}
              className="w-full sm:w-[355px] bg-white rounded-2xl shadow-md p-6 sm:p-8 text-center hover:shadow-xl transition duration-300 border border-white hover:border-primary"
            >
              <div className="flex justify-center mb-4 text-4xl">
                {i === 0 ? "🎯" : i === 1 ? "🤝" : "📈"}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3 text-black">
                {i === 0
                  ? "Quality First"
                  : i === 1
                  ? "Team Collaboration"
                  : "Continuous Growth"}
              </h3>
              <p className="text-[16px] sm:text-[18px] text-gray-700">
                {i === 0 &&
                  "I believe in delivering high-quality solutions that stand the test of time."}
                {i === 1 &&
                  "Success comes from working together and sharing knowledge effectively."}
                {i === 2 &&
                  "Always learning, improving, and adapting to new technologies and methods."}
              </p>
            </div>
          ))}
        </div>

        {/* Tech Stack Badge */}
        <div id="skills">
        <div className="flex justify-center items-center" >
          <span className="text-primary rounded-2xl text-[14px] sm:text-[16px] bg-primary/40 p-2 px-5">
            TECH STACK
          </span>
        </div>
       </div>
        {/* Tech Stack Heading */}
        <div className="flex flex-col sm:flex-row items-center justify-center font-bold mt-3 text-[28px] sm:text-[47px] gap-2">
          <h3 className="text-black">Technologies &</h3>
          <span className="text-primary">Skills</span>
        </div>

        <p className="text-center text-[16px] sm:text-[22px] text-gray-800 px-2">
          A comprehensive overview of the technologies and tools I use to bring
          ideas to <br className="hidden sm:block" /> life
        </p>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center items-center mx-auto w-full xl:w-[1125px] gap-3 sm:gap-2 mt-10 shadow-2xl p-4 rounded-2xl">
          {[
            { key: "frontend", icon: <FaCode />, label: "Frontend" },
            { key: "backend", icon: <FaEquals />, label: "Backend" },
            {
              key: "tools",
              icon: <SlWrench />,
              label: "Tools & DevOps",
              act: "Cloud Platforms",
            },
            { key: "ai", icon: <MdOutlineStars />, label: "AI / ML" },
          ].map((tab) => (
            <div
              key={tab.key}
              onClick={() => {
                setActiveTab(tab.key);
                setActive(tab?.act);
              }}
              className={`flex items-center justify-center gap-2 w-full sm:w-[200px] h-[60px] sm:h-[70px] rounded-2xl cursor-pointer transition
                ${
                  activeTab === tab.key
                    ? "bg-primary shadow-xl"
                    : "bg-white hover:bg-gray-100"
                }`}
            >
              <div
                className={`flex items-center justify-center w-[36px] h-[36px] border-2 rounded-xl
                  ${activeTab === tab.key ? "border-white" : "border-primary"}`}
              >
                {React.cloneElement(tab.icon as any, {
                  className:
                    activeTab === tab.key ? "text-white" : "text-primary",
                })}
              </div>
              <h2
                className={`font-bold text-[16px] sm:text-[18px]
                  ${activeTab === tab.key ? "text-white" : "text-primary"}`}
              >
                {tab.label}
              </h2>
            </div>
          ))}
        </div>

        {/* Frontend / Backend Skills (already responsive grid) */}
        {(activeTab === "frontend" || activeTab === "backend") && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {(activeTab === "frontend" ? technologies : backend).map(
                (skill, index) => (
                  <div
                    key={index}
                    className="flex group flex-col items-center justify-center h-[160px] sm:h-[170px] rounded-2xl border border-gray-100 shadow hover:shadow-2xl hover:border-primary cursor-pointer duration-300 hover:-translate-y-3 group"
                  >
                    <div className="w-20 h-20 rounded-3xl shadow-xl bg-white shadow flex items-center justify-center mb-4 group-hover:bg-primary/15">
                      {skill.icon}
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold group-hover:text-primary text-black">
                      {skill.name}
                    </h3>
                    <div className="h-1 w-10 bg-primary mt-1 hidden group-hover:block" />
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {/* Tools & DevOps */}
        {activeTab === "tools" && (
          <div className="mx-auto w-full xl:w-[1125px] p-4 sm:p-6 mt-16 shadow-2xl rounded-2xl">
            <div className="text-center">
              <h2 className="font-bold text-xl sm:text-2xl pt-2 text-black">
                Choose a Category
              </h2>
              <p className="text-[16px] sm:text-[20px] text-gray-700">
                Explore tools organized by their purpose and functionality
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-4 mt-10">
              {[
                { name: "Cloud Platforms", icon: <FiCloud /> },
                { name: "Git Platforms", icon: <FiGitBranch /> },
                { name: "Payment Gateways", icon: <FiCreditCard /> },
                { name: "Communication", icon: <FiMessageSquare /> },
                { name: "Testing", icon: <GrTest /> },
              ].map((item) => (
                <button
                  key={item.name}
                  onClick={() => setActive(item.name)}
                  className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all cursor-pointer shadow-xl hover:shadow duration-500 hover:scale-105
                    ${
                      active === item.name
                        ? "bg-primary text-white border-primar shadow-lg"
                        : "bg-white text-black border-gray-200 hover:shadow-md"
                    }`}
                >
                  <div className="flex items-center justify-center w-[36px] h-[36px] border border-2 border-gray-200 rounded-xl">
                    {item.icon}
                  </div>
                  <h2 className="mt-2 font-bold text-[16px] sm:text-[18px]">
                    {item.name}
                  </h2>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Cloud Platforms */}
        {active === "Cloud Platforms" && (
          <div className="max-w-6xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ">
              {cloudPlatforms.map((skill, index) => (
                <div
                  key={index}
                  className="flex group flex-col items-center justify-center h-[170px] rounded-2xl border border-gray-100 shadow hover:shadow-2xl hover:border-primary cursor-pointer duration-300 hover:-translate-y-3 group"
                >
                  <div className="w-20 h-20 rounded-3xl shadow-xl bg-white shadow flex items-center justify-center mb-4 group-hover:bg-primary/15">
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-semibold group-hover:text-primary text-black">
                    {skill.name}
                  </h3>
                  <div className="h-1 w-10 mt-1 hidden group-hover:block" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Git Platforms */}
        {active === "Git Platforms" && (
          <div className="max-w-6xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gitPlatforms.map((skill, index) => (
                <div
                  key={index}
                  className="flex group flex-col items-center justify-center h-[170px] rounded-2xl border border-gray-100 shadow hover:shadow-2xl hover:border-primary cursor-pointer duration-300 hover:-translate-y-3 group"
                >
                  <div className="w-20 h-20 rounded-3xl shadow-xl bg-white shadow flex items-center justify-center mb-4 group-hover:bg-primary/15">
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-semibold group-hover:text-primary text-black">
                    {skill.name}
                  </h3>
                  <div className="h-1 w-10 bg-primary mt-1 hidden group-hover:block" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Payment Gateways */}
        {active === "Payment Gateways" && (
          <div className="max-w-6xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {paymentGateways.map((skill, index) => (
                <div
                  key={index}
                  className="flex group flex-col items-center justify-center h-[170px] rounded-2xl border border-gray-100 shadow hover:shadow-2xl hover:border-primary cursor-pointer duration-300 hover:-translate-y-3 group"
                >
                  <div className="w-20 h-20 rounded-3xl shadow-xl bg-white shadow flex items-center justify-center mb-4 group-hover:bg-primary/15">
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-semibold group-hover:text-primary text-black">
                    {skill.name}
                  </h3>
                  <div className="h-1 w-10 bg-primary mt-1 hidden group-hover:block" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AI/ML skills */}
        {activeTab === "ai" && (
          <div className="max-w-6xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {ai.map((skill, index) => (
                <div
                  key={index}
                  className="flex group flex-col items-center justify-center h-[170px] rounded-2xl border border-gray-100 shadow hover:shadow-2xl hover:border-primary cursor-pointer duration-300 hover:-translate-y-3 group"
                >
                  <div className="w-20 h-20 rounded-3xl shadow-xl bg-white shadow flex items-center justify-center mb-4 group-hover:bg-primary/15">
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-semibold group-hover:text-primary text-black">
                    {skill.name}
                  </h3>
                  <div className="h-1 w-10 bg-primary mt-1 hidden group-hover:block" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Communication */}
        {active === "Communication" && (
          <div className="max-w-6xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {communication.map((skill, index) => (
                <div
                  key={index}
                  className="flex group flex-col items-center justify-center h-[170px] rounded-2xl border border-gray-100 shadow hover:shadow-2xl hover:border-primary cursor-pointer duration-300 hover:-translate-y-3 group"
                >
                  <div className="w-20 h-20 rounded-3xl shadow-xl bg-white shadow flex items-center justify-center mb-4 group-hover:bg-primary/15">
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-semibold group-hover:text-primary text-black">
                    {skill.name}
                  </h3>
                  <div className="h-1 w-10 bg-primary mt-1 hidden group-hover:block" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Testing */}
        {active === "Testing" && (
          <div className="max-w-6xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {test.map((skill, index) => (
                <div
                  key={index}
                  className="flex group flex-col items-center justify-center h-[170px] rounded-2xl border border-gray-100 shadow hover:shadow-2xl hover:border-primary cursor-pointer duration-300 hover:-translate-y-3 group"
                >
                  <div className="w-20 h-20 rounded-3xl shadow-xl bg-white shadow flex items-center justify-center mb-4 group-hover:bg-primary/15">
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-semibold group-hover:text-primary text-black">
                    {skill.name}
                  </h3>
                  <div className="h-1 w-10 bg-primary mt-1 hidden group-hover:block" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CorsValues;
