"use client";
import React, { useState, useEffect } from "react";
import { PiDownloadSimpleBold } from "react-icons/pi";
import AboutMe from "../components/about/AboutMe";
import { IoArrowDownOutline } from "react-icons/io5";

const words = ["Muhammad Shehroze", "Product Builder", "Tech Problem Solver"];

const Hero = () => {
  const stats = [
    { value: "4+", label: "Years of Experience" },
    { value: "15+", label: "Projects Completed" },
    { value: "40+", label: "Mentees Mentored" },
    { value: "15+", label: "Juniors Mentored" },
  ];

  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    const handleTyping = () => {
      const fullText = words[currentWordIndex];
      if (isDeleting) {
        setDisplayedText(fullText.substring(0, displayedText.length - 1));
      } else {
        setDisplayedText(fullText.substring(0, displayedText.length + 1));
      }

      // Typing speed
      let speed = 300;
      if (isDeleting) speed /= 20;

      // When word is complete
      if (!isDeleting && displayedText === fullText) {
        timeout = setTimeout(() => setIsDeleting(true), 1000);
      }
      // When word is fully deleted
      else if (isDeleting && displayedText === "") {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      }

      timeout = setTimeout(handleTyping, speed);
    };

    timeout = setTimeout(handleTyping, 200);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting]);

  return (
    <>
      {/* HERO SECTION */}
      <div className="flex flex-col lg:flex-row py-7 bg-white" id="#">
        {/* Left Side */}
        <div className="px-6 sm:px-10 lg:px-16 w-full lg:w-[50%] mt-5 pt-10 lg:pt-20">
          <h1 className="font-bold text-[40px] sm:text-[48px] lg:text-[52px] leading-tight text-black">
            Hi, I{"'"}m <span className="text-primary">{displayedText}|</span>
          </h1>

          <h2 className="font-semibold mt-2 text-[22px] sm:text-[26px] lg:text-[30px] text-gray-800">
            Full Stack Software Engineer with Business & Product Mindset
          </h2>

          <div className="mt-4 text-gray-700 leading-7 text-[16px] sm:text-[18px] lg:text-xl">
            I <span className="text-primary">don{"'"}t just code</span>, I{" "}
            <span className="text-primary">build systems that scale</span> and{" "}
            <span className="text-primary">
              solve real problems for people.
            </span>
            With 4+ years of experience delivering full-stack solutions across{" "}
            <span className="text-primary">
              ride-hailing, healthcare, e-commerce
            </span>
            , and <span className="text-primary">streaming</span>, I blend
            product thinking with technical depth. From{" "}
            <span className="text-primary">architecting microservices</span> to
            integrating{" "}
            <span className="text-primary">AI-powered automation</span>, I turn
            complex business problems into elegant, production-ready solutions.
            I bring <span className="text-primary">startup speed</span> and{" "}
            <span className="text-primary">engineering discipline</span> to
            every project.
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-8">
            <a
              href="Resume"
              className="flex items-center justify-center w-full gap-3 lg:w-[210px] h-[55px] text-white rounded-lg font-medium bg-primary/85 hover:bg-primary hover:scale-105 duration-500"
            >
              View My Work
              <IoArrowDownOutline size={18} />
            </a>

            <a
              href="/resume.pdf"
              download
              className="flex items-center justify-center w-full gap-3 lg:w-[210px] h-[55px] text-white rounded-lg font-medium bg-primary/85 hover:bg-primary hover:scale-105 duration-500"
            >
              <PiDownloadSimpleBold size={18} />
              Download Resume
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="w-full lg:w-[50%] flex items-center justify-center pt-10 lg:pt-20">
          <div className="h-[400px] w-[345px] border-primary border-6 rounded-2xl overflow-hidden hover:-translate-y-2 duration-600  cursor-pointer">
            <img
              src="/assets/Shehrozebhai.png"
              alt="profile"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* STATS */}
      <div className="px-6 sm:px-10 lg:px-16 grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 bg-white">
        {stats.map((item, index) => (
          <div
            key={index}
            className="text-center w-[95%] h-[100px] mx-auto bg-white hover:border-primary rounded-xl shadow-lg"
          >
            <div className="font-semibold mt-2 text-[30px] text-primary">
              {item.value}
            </div>
            <span className="text-primary">{item.label}</span>
          </div>
        ))}
      </div>
      {/* ABOUT ME */}
      <div className="pt-20 bg-white">
        <AboutMe />
      </div>
    </>
  );
};

export default Hero;
