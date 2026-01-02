"use client";
import {
  challenges,
  challenges2,
  challenges3,
  challenges4,
  data,
  data2,
  data3,
  data4,
  stackData,
  stackData2,
  stackData3,
  stackData4,
} from "@/data";
import React, { useState } from "react";
import { FaArrowTrendUp, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { GoLightBulb } from "react-icons/go";
import { IoIosClose } from "react-icons/io";

const RecentProjects = () => {
  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [open3, setOpen3] = useState(false);
  const [open4, setOpen4] = useState(false);

  return (
    <div id="projects">
      <div className="px-3 md:px-0 bg-white pt-12">
        <div className="flex justify-center items-center">
          <h2 className="text-primary rounded-2xl text-[18px] bg-primary/40 p-2 lg:px-5 font-medium">
            Featured Work
          </h2>
        </div>
        <h1 className="text-5xl font-bold text-center lg:mt-[32px] text-black">
          Recent <span className="text-primary">Projects</span>
        </h1>
        <p className="text-gray-700 text-2xl mx-auto text-center mt-[24px]">
          A showcase of my latest work, featuring full-stack applications,
          mobile apps, and <br /> innovative solutions
        </p>

        {/* BOX 1 */}
        <div className="flex flex-col lg:flex-row lg:pr-20 mt-[64px] gap-8">
          {/* left side >>> Image */}
          <div
            className="
    w-full lg:w-[51%] h-auto
    bg-gray-100
    flex flex-col gap-5 pt-4
    items-center lg:items-end
    rounded-3xl lg:ml-[60px]
    overflow-hidden
    cursor-pointer
    duration-500 ease-in-out
    hover:bg-gradient-to-t
    hover:from-gray-400
    hover:to-gray-200
    group
  "
          >
            <div className="flex items-center justify-center text-white font-medium mr-3 w-[60px] h-[28px] bg-green-500 rounded-2xl gap-1">
              <div className="h-2 w-2 rounded-full bg-white animate-pulse"></div>
              Live
            </div>
            <div className="flex items-center pt-5 pb-24 w-full justify-center group-hover:-translate-y-2 group-hover:scale-105 duration-300">
              <img
                src="/assets/uprides.png"
                alt=""
                className="h-full w-full max-w-lg lg:max-w-none duration-300 hover:scale-105 shadow shadow-2xl object-contain"
              />
            </div>
          </div>

          {/* Right side */}
          <div className="w-full lg:w-[43%] mt-10 lg:mt-0 md:px-4 lg:px-0">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-black">
              UPRides - Ride-Hailing Platform
            </h2>
            <p className="text-md sm:text-lg text-gray-600 font-normal">
              Built Portugal{"'"}s first subscription-based ride-hailing
              platform <br className="hidden sm:block" /> with real-time
              driver-rider matching and AI-powered KYC{" "}
              <br className="hidden sm:block" /> automation.
            </p>

            <div className="flex gap-2 flex-wrap mt-4 pr-0 sm:pr-4">
              {[
                "TypeScript",
                "Node.js",
                "Apache Kafka",
                "gRPC",
                "BullMQ",
                "Redis",
                "Tile38",
                "Geofencing",
                "WebSockets",
                "Next.js",
                "MongoDB",
                "PostgreSQL",
                "Stripe",
                "Docker",
                "CI/CD",
                "AI/ML",
              ].map((tech, index) => (
                <span
                  key={index}
                  className="text-primary rounded-2xl bg-primary/20 px-2 py-1 inline-flex items-center justify-center text-sm sm:text-base"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row mt-[24px] gap-4">
              <button className="flex items-center justify-center gap-2 text-sm sm:text-base bg-primary w-full sm:w-[112px] h-[36px] text-white rounded-2xl cursor-pointer">
                <FaArrowUpRightFromSquare />
                Visit Live
              </button>
              <button
                onClick={() => setOpen(true)}
                className="flex items-center justify-center gap-2 text-sm sm:text-base w-full sm:w-[130px] h-[36px] text-primary bg-white border border-primary border-2 hover:bg-primary hover:text-white rounded-xl cursor-pointer duration-300 hover:scale-105"
              >
                View Details
              </button>

              {open && (
                <div className="fixed top-0 left-0 bg-black/70 h-screen w-screen z-[99999] flex items-center justify-center px-4">
                  <div className="bg-white h-[90vh] w-full max-w-6xl rounded-3xl overflow-y-auto">
                    <div className="flex items-center w-full justify-between border-b-[0.2px] border-b-gray-200 h-[84px] px-4 z-[9999] sticky top-0 bg-white">
                      <h2 className="text-2xl sm:text-3xl font-bold text-black">
                        UPRides - Ride-Hailing Platform
                      </h2>
                      <IoIosClose
                        size={30}
                        className="cursor-pointer text-gray-600 hover:text-gray-800 duration-300"
                        onClick={() => setOpen(false)}
                      />
                    </div>

                    {/* Image Bar */}
                    <div className="flex flex-col lg:flex-row w-full pt-8 bg-white px-4 lg:px-8 gap-6 lg:gap-8">
                      <div className="w-full lg:w-[50%] relative flex justify-center lg:justify-start">
                        <img
                          src="/assets/uprides.png"
                          alt=""
                          className="w-full lg:w-[520px] h-[250px] sm:h-[350px] object-cover rounded-2xl duration-300 hover:scale-105"
                        />
                        <div className="flex items-center justify-center text-white mr-3 w-32 h-7 font-medium bg-green-500 rounded-2xl gap-1 absolute top-64 sm:top-76 left-4">
                          <div className="h-2 w-2 rounded-full bg-white animate-pulse"></div>
                          Live Platform
                        </div>
                      </div>
                      <div className="flex flex-col gap-4 lg:gap-5 w-full lg:w-[50%]">
                        <div className="flex gap-2 items-center">
                          <div className="relative rounded-full h-6 w-6 border-2 p-[3px] border-primary flex items-center justify-center">
                            <div className="relative rounded-full h-4 w-4 border-2 p-[2px] border-primary flex items-center justify-center">
                              <div className="relative rounded-full h-2 w-2 border-2 p-[1px] border-primary flex items-center justify-center"></div>
                            </div>
                          </div>
                          <h2 className="text-xl sm:text-2xl font-bold text-black">
                            Project Overview
                          </h2>
                        </div>
                        <div className="flex flex-col gap-4">
                          <p className="text-gray-700 text-base sm:text-lg">
                            UPRides is Portugal{"'"}s first subscription-based
                            ride-hailing platform, operating similarly to Uber
                            but with a unique driver subscription model. The
                            platform enables drivers to keep 100% of their
                            earnings by paying a fixed subscription fee,
                            revolutionizing the ride-hailing industry. Led
                            backend engineering efforts with focus on system
                            design, scalability, and real-time architecture to
                            support millions of users with high performance, low
                            latency, and operational resilience.
                          </p>
                          <p className="p-4 sm:p-[24px] h-auto bg-sky-50 rounded-2xl border border-sky-200 hover:shadow-xl font-medium text-gray-800">
                            <span className="text-primary">
                              Key Achievement:
                            </span>{" "}
                            Led backend engineering for UPRides, Portugal{"'"}s
                            first subscription-based ride-hailing platform.
                            Architected real-time, event-driven microservices
                            with Redpanda Kafka, gRPC, and Redis, enabling
                            sub-millisecond driver-rider communication.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Challenges & Solutions */}
                    <div className="flex px-4 lg:px-8 gap-2 mt-8">
                      <GoLightBulb size={25} className="text-primary" />
                      <h3 className="font-bold text-xl sm:text-2xl gap-2 mb-6 text-black">
                        Challenges & Solutions
                      </h3>
                    </div>

                    <div className="flex flex-col gap-6 px-4 lg:px-8">
                      {challenges.map((item, index) => (
                        <div key={index}>
                          <div className="border border-gray-200 rounded-2xl border-l-4 border-l-primary h-auto w-full cursor-pointer shadow shadow-sm hover:shadow-lg duration-300 py-4">
                            <div className="p-4 sm:p-6 pt-10">
                              <h4 className="text-lg sm:text-xl font-bold mb-3 text-black">
                                {item.title}
                              </h4>

                              <p className="text-red-600 font-semibold mb-2">
                                Problem:
                              </p>
                              <p className="text-gray-700 mb-2">
                                {item.problem}
                              </p>

                              <p className="text-green-600 font-semibold mb-2">
                                Solution:
                              </p>
                              <p className="text-gray-700">{item.solution}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Key Results */}
                    <div className="mt-10 px-4 lg:px-8">
                      <div className="flex gap-2 items-center mb-4">
                        <FaArrowTrendUp size={20} className="text-primary" />
                        <h3 className="text-xl sm:text-2xl font-bold text-black">
                          Key Results
                        </h3>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {data.map((item, index) => (
                          <div
                            key={index}
                            className="p-4 rounded-xl bg-sky-50 border border-sky-100 shadow hover:shadow-lg cursor-pointer w-full sm:w-[530px] h-[80px]"
                          >
                            <p className="text-gray-700 font-medium">{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technologies Stack */}
                    <div className="mt-6 px-4 lg:px-8">
                      <h3 className="text-xl sm:text-2xl font-bold mb-6 text-black">
                        Technologies Stack
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {stackData.map((item, index) => (
                          <div
                            key={index}
                            className="w-full sm:w-[520px] h-[135px] bg-sky-50 border border-sky-100 p-5 rounded-2xl shadow hover:shadow-lg cursor-pointer"
                          >
                            <p className="font-bold mb-2 text-primary">
                              {item.title}
                            </p>
                            <p className="text-gray-700">{item.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 px-4 lg:px-8 my-8">
                      <button className="flex items-center justify-center gap-2 text-sm sm:text-base bg-primary/85 w-full sm:w-36 h-[36px] text-white rounded-xl cursor-pointer hover:scale-105 duration-300 hover:bg-primary">
                        <FaArrowUpRightFromSquare />
                        Visit Live Site
                      </button>
                      <button
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-center gap-2 text-sm sm:text-base bg-gray-200 w-full sm:w-24 h-[36px] text-black rounded-xl cursor-pointer hover:bg-gray-300 duration-300"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* BOX 2 */}
        <div className="flex flex-col lg:flex-row mt-[64px] gap-8">
          {/* Left side >>> Text */}
          <div className="w-full lg:w-[43%] lg:ml-[60px] mt-10 lg:mt-0 md:px-4 lg:px-0">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-black">
              Tasleem Taxi - Ride-Hailing <br /> Platform
            </h2>
            <p className="text-md sm:text-lg text-gray-600 font-normal">
              Built Oman-based ride-hailing platform with separate{" "}
              <br className="hidden sm:block" />
              microservices for driver tracking, authentication, and real-time{" "}
              <br className="hidden sm:block" /> analytics using RabbitMQ and
              WebSockets.
            </p>

            <div className="flex gap-2 flex-wrap mt-4 pr-0 sm:pr-4">
              {[
                "TypeScript",
                "Node.js",
                "Express",
                "WebSockets",
                "Redis",
                "RabbitMQ",
                "BullMQ",
                "MongoDB",
                "PostgreSQL",
                "Microservices",
                "CI/CD",
                "Docker",
              ].map((tech, index) => (
                <span
                  key={index}
                  className="text-primary rounded-2xl bg-primary/20 px-2 py-1 inline-flex items-center justify-center text-sm sm:text-base"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row mt-[24px] gap-4">
              <button className="flex items-center justify-center gap-2 text-sm sm:text-base bg-primary w-full sm:w-[112px] h-[36px] text-white rounded-2xl cursor-pointer">
                <FaArrowUpRightFromSquare />
                Visit Live
              </button>
              <button
                onClick={() => setOpen2(true)}
                className="flex items-center justify-center gap-2 text-sm sm:text-base w-full sm:w-[130px] h-[36px] text-primary bg-white border border-primary border-2 hover:bg-primary hover:text-white rounded-xl cursor-pointer duration-300 hover:scale-105"
              >
                View Details
              </button>

              {open2 && (
                <div className="fixed top-0 left-0 bg-black/70 h-screen w-screen z-[99999] flex items-center justify-center px-4">
                  <div className="bg-white h-[90vh] w-full max-w-6xl rounded-3xl overflow-y-auto">
                    {/* Header */}
                    <div className="flex items-center w-full justify-between border-b-[0.2px] border-b-gray-200 h-[84px] px-4 z-[9999] sticky top-0 bg-white">
                      <h2 className="text-2xl sm:text-3xl font-bold text-black">
                        Tasleem Taxi - Ride-Hailing Platform
                      </h2>
                      <IoIosClose
                        size={30}
                        className="cursor-pointer text-gray-600 hover:text-gray-800 duration-300"
                        onClick={() => setOpen2(false)}
                      />
                    </div>

                    {/* Image Bar */}
                    <div className="flex flex-col lg:flex-row w-full pt-8 bg-white px-4 lg:px-8 gap-6 lg:gap-8">
                      <div className="w-full lg:w-[50%] relative flex justify-center lg:justify-start">
                        <img
                          src="/assets/tasleemtaxi.png"
                          alt=""
                          className="w-full lg:w-[520px] h-[250px] sm:h-[350px] object-cover rounded-2xl duration-300 hover:scale-105"
                        />
                        <div className="flex items-center justify-center text-white mr-3 w-32 h-7 font-medium bg-green-500 rounded-2xl gap-1 absolute top-64 sm:top-76 left-4">
                          <div className="h-2 w-2 rounded-full bg-white animate-pulse"></div>
                          Live Platform
                        </div>
                      </div>

                      <div className="flex flex-col gap-4 lg:gap-5 w-full lg:w-[50%]">
                        <div className="flex gap-2 items-center">
                          <div className="relative rounded-full h-6 w-6 border-2 p-[3px] border-primary flex items-center justify-center">
                            <div className="relative rounded-full h-4 w-4 border-2 p-[2px] border-primary flex items-center justify-center">
                              <div className="relative rounded-full h-2 w-2 border-2 p-[1px] border-primary flex items-center justify-center"></div>
                            </div>
                          </div>
                          <h2 className="text-xl sm:text-2xl font-bold text-black">
                            Project Overview
                          </h2>
                        </div>

                        <div className="flex flex-col gap-4">
                          <p className="text-gray-700 text-base sm:text-lg">
                            Tasleem Taxi is a ride-hailing platform operating in
                            Oman, designed to provide efficient, reliable ride
                            services across specific geographic zones. The
                            platform was built with a microservices architecture
                            focusing on real-time operations, performance
                            optimization, and scalable infrastructure. The
                            system handles driver tracking, ride matching,
                            payment processing, and analytics through
                            independent services that communicate via message
                            queues and WebSocket connections.
                          </p>
                          <p className="p-4 sm:p-[24px] h-auto bg-sky-50 rounded-2xl border border-sky-200 hover:shadow-xl font-medium text-gray-800">
                            <span className="text-primary">
                              Key Achievement:
                            </span>{" "}
                            Led backend engineering for Tasleem Taxi,
                            architecting real-time, event-driven microservices
                            with RabbitMQ, Redis, and WebSockets for efficient
                            driver-rider communication.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Challenges & Solutions */}
                    <div className="flex px-4 lg:px-8 gap-2 mt-8">
                      <GoLightBulb size={25} className="text-primary" />
                      <h3 className="font-bold text-xl sm:text-2xl gap-2 mb-6 text-black">
                        Challenges & Solutions
                      </h3>
                    </div>

                    <div className="flex flex-col gap-6 px-4 lg:px-8">
                      {challenges2.map((item, index) => (
                        <div key={index}>
                          <div className="border border-gray-200 rounded-2xl border-l-4 border-l-primary h-auto w-full cursor-pointer shadow shadow-sm hover:shadow-lg duration-300 py-4">
                            <div className="p-4 sm:p-6 pt-10">
                              <h4 className="text-lg sm:text-xl font-bold mb-3">
                                {item.title}
                              </h4>

                              <p className="text-red-600 font-semibold mb-2">
                                Problem:
                              </p>
                              <p className="text-gray-700 mb-2">
                                {item.problem}
                              </p>

                              <p className="text-green-600 font-semibold mb-2">
                                Solution:
                              </p>
                              <p className="text-gray-700">{item.solution}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Key Results */}
                    <div className="mt-10 px-4 lg:px-8">
                      <div className="flex gap-2 items-center mb-4">
                        <FaArrowTrendUp size={20} className="text-primary" />
                        <h3 className="text-xl sm:text-2xl font-bold text-black">
                          Key Results
                        </h3>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {data2.map((item, index) => (
                          <div
                            key={index}
                            className="p-4 rounded-xl bg-sky-50 border border-sky-100 shadow hover:shadow-lg cursor-pointer w-full sm:w-[530px] h-[80px]"
                          >
                            <p className="text-gray-700 font-medium">{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technologies Stack */}
                    <div className="mt-6 px-4 lg:px-8">
                      <h3 className="text-xl sm:text-2xl font-bold mb-6 text-black">
                        Technologies Stack
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {stackData2.map((item, index) => (
                          <div
                            key={index}
                            className="w-full sm:w-[520px] h-[135px] bg-sky-50 border border-sky-100 p-5 rounded-2xl shadow hover:shadow-lg cursor-pointer"
                          >
                            <p className="font-bold mb-2 text-primary">
                              {item.title}
                            </p>
                            <p className="text-gray-700">{item.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 px-4 lg:px-8 my-8">
                      <button className="flex items-center justify-center gap-2 text-sm sm:text-base bg-primary/85 w-full sm:w-36 h-[36px] text-white rounded-xl cursor-pointer hover:scale-105 duration-300 hover:bg-primary">
                        <FaArrowUpRightFromSquare />
                        Visit Live Site
                      </button>
                      <button
                        onClick={() => setOpen2(false)}
                        className="flex items-center justify-center gap-2 text-sm sm:text-base bg-gray-200 w-full sm:w-24 h-[36px] text-black rounded-xl cursor-pointer hover:bg-gray-300 duration-300"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right side >>> Image */}
          <div
            className="
    w-full lg:w-[51%] h-auto
    md:mr-0 lg:mr-20
    bg-gray-100
    flex flex-col gap-5 pt-4
    items-center lg:items-end
    rounded-3xl
    overflow-hidden
    cursor-pointer
    duration-500 ease-in-out
    hover:bg-gradient-to-t
    hover:from-gray-400
    hover:to-gray-200
    group
  "
          >
            <div className="flex items-center justify-center text-white font-medium mr-3 w-[60px] h-[28px] bg-green-500 rounded-2xl gap-1">
              <div className="h-2 w-2 rounded-full bg-white animate-pulse"></div>
              Live
            </div>
            <div className="flex items-center pt-5 pb-24 w-full justify-center group-hover:-translate-y-2 group-hover:scale-105 duration-300">
              <img
                src="/assets/tasleemtaxi.png"
                alt=""
                className="flex items-center justify-center h-full w-full max-w-lg lg:max-w-none duration-300 hover:scale-105 shadow shadow-2xl object-contain"
              />
            </div>
          </div>
        </div>

        {/* BOX 3 */}
        <div className="flex flex-col lg:flex-row lg:pr-20 mt-[64px] gap-8">
          {/* left side >>> Image */}
          <div
            className="
    w-full lg:w-[51%] h-auto
    bg-gray-100
    flex flex-col gap-5 pt-4
    items-center lg:items-end
    rounded-3xl lg:ml-[60px]
    overflow-hidden
    cursor-pointer
    duration-500 ease-in-out
    hover:bg-gradient-to-t
    hover:from-gray-400
    hover:to-gray-200
    group
  "
          >
            <div className="flex items-center justify-center text-white font-medium mr-3 w-[60px] h-[28px] bg-green-500 rounded-2xl gap-1">
              <div className="h-2 w-2 rounded-full bg-white animate-pulse"></div>
              Live
            </div>
            <div className="flex items-center pt-5 pb-24 w-full justify-center group-hover:-translate-y-2 group-hover:scale-105 duration-300">
              <img
                src="/assets/syspos.png"
                alt=""
                className="h-full w-full max-w-lg lg:max-w-none duration-300 hover:scale-105 shadow shadow-2xl object-contain"
              />
            </div>
          </div>

          {/* Right side */}
          <div className="w-full lg:w-[43%] mt-10 lg:mt-0 md:px-4 lg:px-0">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-black">
              SYS POS - Offline E-Commerce Booking Platform
            </h2>
            <p className="text-md sm:text-lg text-gray-600 font-normal">
              Offline-first e-commerce platform with local data storage, order
              synchronization, multi-store stock management, and advanced
              analytics.
            </p>

            <div className="flex gap-2 flex-wrap mt-4 pr-0 sm:pr-4">
              {[
                "Next.js",
                "TypeScript",
                "RTQ",
                "PouchDB",
                "IndexedDB",
                "Node.js",
                "MySQL",
                "Redis",
                "Cron Jobs",
                "Factory Pattern",
              ].map((tech, index) => (
                <span
                  key={index}
                  className="text-primary rounded-2xl bg-primary/20 px-2 py-1 inline-flex items-center justify-center text-sm sm:text-base"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row mt-[24px] gap-4">
              <button className="flex items-center justify-center gap-2 text-sm sm:text-base bg-primary w-full sm:w-[112px] h-[36px] text-white rounded-2xl cursor-pointer">
                <FaArrowUpRightFromSquare />
                Visit Live
              </button>
              <button
                onClick={() => setOpen3(true)}
                className="flex items-center justify-center gap-2 text-sm sm:text-base w-full sm:w-[130px] h-[36px] text-primary bg-white border border-primary border-2 hover:bg-primary hover:text-white rounded-xl cursor-pointer duration-300 hover:scale-105"
              >
                View Details
              </button>

              {open3 && (
                <div className="fixed top-0 left-0 bg-black/70 h-screen w-screen z-[99999] flex items-center justify-center px-4">
                  <div className="bg-white h-[90vh] w-full max-w-6xl rounded-3xl overflow-y-auto">
                    <div className="flex items-center w-full justify-between border-b-[0.2px] border-b-gray-200 h-[84px] px-4 z-[9999] sticky top-0 bg-white">
                      <h2 className="text-2xl sm:text-3xl font-bold text-black">
                        SYS POS - Offline E-Commerce Booking Platform
                      </h2>
                      <IoIosClose
                        size={30}
                        className="cursor-pointer text-gray-600 hover:text-gray-800 duration-300"
                        onClick={() => setOpen3(false)}
                      />
                    </div>

                    {/* Image Bar */}
                    <div className="flex flex-col lg:flex-row w-full pt-8 bg-white px-4 lg:px-8 gap-6 lg:gap-8">
                      <div className="w-full lg:w-[50%] relative flex justify-center lg:justify-start">
                        <img
                          src="/assets/syspos.png"
                          alt=""
                          className="w-full lg:w-[520px] h-[250px] sm:h-[350px] object-cover rounded-2xl duration-300 hover:scale-105"
                        />
                        <div className="flex items-center justify-center text-white mr-3 w-32 h-7 font-medium bg-green-500 rounded-2xl gap-1 absolute top-64 sm:top-76 left-4">
                          <div className="h-2 w-2 rounded-full bg-white animate-pulse"></div>
                          Live Platform
                        </div>
                      </div>

                      <div className="flex flex-col gap-4 lg:gap-5 w-full lg:w-[50%]">
                        <div className="flex gap-2 items-center">
                          <div className="relative rounded-full h-6 w-6 border-2 p-[3px] border-primary flex items-center justify-center">
                            <div className="relative rounded-full h-4 w-4 border-2 p-[2px] border-primary flex items-center justify-center">
                              <div className="relative rounded-full h-2 w-2 border-2 p-[1px] border-primary flex items-center justify-center"></div>
                            </div>
                          </div>
                          <h2 className="text-xl sm:text-2xl font-bold text-black">
                            Project Overview
                          </h2>
                        </div>
                        <div className="flex flex-col gap-4">
                          <p className="text-gray-700 text-base sm:text-lg">
                            SYS POS is an offline-first e-commerce booking
                            platform designed to operate seamlessly in areas
                            with unreliable internet connectivity. The system
                            enables users to browse products, check quantities,
                            and complete bookings entirely offline, with
                            automatic synchronization when internet connectivity
                            is restored. Built with Next.js, TypeScript, and RTQ
                            for efficient API integration, the platform uses
                            PouchDB and IndexedDB for local data storage and
                            implements background job processing for order
                            synchronization. The system includes comprehensive
                            admin analytics, multi-store stock management, and
                            optimized search capabilities.
                          </p>
                          <p className="p-4 sm:p-[24px] h-auto bg-sky-50 rounded-2xl border border-sky-200 hover:shadow-xl font-medium text-gray-800">
                            <span className="text-primary">
                              Key Achievement:
                            </span>
                            Built an offline-first e-commerce booking platform
                            with PouchDB and IndexedDB for local data storage,
                            enabling seamless offline-to-online synchronization
                            with RTQ API integration.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Challenges & Solutions */}
                    <div className="flex px-4 lg:px-8 gap-2 mt-8">
                      <GoLightBulb size={25} className="text-primary" />
                      <h3 className="font-bold text-xl sm:text-2xl gap-2 mb-6 text-black">
                        Challenges & Solutions
                      </h3>
                    </div>

                    <div className="flex flex-col gap-6 px-4 lg:px-8">
                      {challenges3.map((item, index) => (
                        <div key={index}>
                          <div className="border border-gray-200 rounded-2xl border-l-4 border-l-primary h-auto w-full cursor-pointer shadow shadow-sm hover:shadow-lg duration-300 py-4">
                            <div className="p-4 sm:p-6 pt-10">
                              <h4 className="text-lg sm:text-xl font-bold mb-3">
                                {item.title}
                              </h4>

                              <p className="text-red-600 font-semibold mb-2">
                                Problem:
                              </p>
                              <p className="text-gray-700 mb-2">
                                {item.problem}
                              </p>

                              <p className="text-green-600 font-semibold mb-2">
                                Solution:
                              </p>
                              <p className="text-gray-700">{item.solution}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Key Results */}
                    <div className="mt-10 px-4 lg:px-8">
                      <div className="flex gap-2 items-center mb-4">
                        <FaArrowTrendUp size={20} className="text-primary" />
                        <h3 className="text-xl sm:text-2xl font-bold text-black">
                          Key Results
                        </h3>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {data3.map((item, index) => (
                          <div
                            key={index}
                            className="p-4 rounded-xl bg-sky-50 border border-sky-100 shadow hover:shadow-lg cursor-pointer w-full sm:w-[530px] h-[80px]"
                          >
                            <p className="text-gray-700 font-medium">{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technologies Stack */}
                    <div className="mt-6 px-4 lg:px-8">
                      <h3 className="text-xl sm:text-2xl font-bold mb-6 text-black">
                        Technologies Stack
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {stackData3.map((item, index) => (
                          <div
                            key={index}
                            className="w-full sm:w-[520px] h-[135px] bg-sky-50 border border-sky-100 p-5 rounded-2xl shadow hover:shadow-lg cursor-pointer"
                          >
                            <p className="font-bold mb-2 text-primary">
                              {item.title}
                            </p>
                            <p className="text-gray-700">{item.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 px-4 lg:px-8 my-8">
                      <button className="flex items-center justify-center gap-2 text-sm sm:text-base bg-primary/85 w-full sm:w-36 h-[36px] text-white rounded-xl cursor-pointer hover:scale-105 duration-300 hover:bg-primary">
                        <FaArrowUpRightFromSquare />
                        Visit Live Site
                      </button>
                      <button
                        onClick={() => setOpen3(false)}
                        className="flex items-center justify-center gap-2 text-sm sm:text-base bg-gray-200 w-full sm:w-24 h-[36px] text-black rounded-xl cursor-pointer hover:bg-gray-300 duration-300"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* BOX 4 */}
        <div className="flex flex-col lg:flex-row mt-[64px] gap-8">
          {/* Left side >>> Text */}
          <div className="w-full lg:w-[43%] lg:ml-[60px] mt-10 lg:mt-0 md:px-4 lg:px-0">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-black">
              BellHopt - Pre-Arrival Groceries Booking Platform
            </h2>
            <p className="text-md sm:text-lg text-gray-600 font-normal">
              Pre-arrival grocery booking platform for Airbnb customers with
              automated email marketing, driver management, and order tracking.
            </p>

            <div className="flex gap-2 flex-wrap mt-4 pr-0 sm:pr-4">
              {[
                "Node.js",
                "MongoDB",
                "SendGrid",
                "JWT",
                "OAuth2",
                "Cron Jobs",
                "React.js",
                "React Native",
                "Redux",
                "Email Scraping",
              ].map((tech, index) => (
                <span
                  key={index}
                  className="text-primary rounded-2xl bg-primary/20 px-2 py-1 inline-flex items-center justify-center text-sm sm:text-base"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row mt-[24px] gap-4">
              <button className="flex items-center justify-center gap-2 text-sm sm:text-base bg-primary w-full sm:w-[112px] h-[36px] text-white rounded-2xl cursor-pointer">
                <FaArrowUpRightFromSquare />
                Visit Live
              </button>
              <button
                onClick={() => setOpen4(true)}
                className="flex items-center justify-center gap-2 text-sm sm:text-base w-full sm:w-[130px] h-[36px] text-primary bg-white border border-primary border-2 hover:bg-primary hover:text-white rounded-xl cursor-pointer duration-300 hover:scale-105"
              >
                View Details
              </button>

              {open4 && (
                <div className="fixed top-0 left-0 bg-black/70 h-screen w-screen z-[99999] flex items-center justify-center px-4">
                  <div className="bg-white h-[90vh] w-full max-w-6xl rounded-3xl overflow-y-auto">
                    {/* Header */}
                    <div className="flex items-center w-full justify-between border-b-[0.2px] border-b-gray-200 h-[84px] px-4 z-[9999] sticky top-0 bg-white">
                      <h2 className="text-2xl sm:text-3xl font-bold text-black">
                        BellHopt - Pre-Arrival Groceries Booking Platform
                      </h2>
                      <IoIosClose
                        size={30}
                        className="cursor-pointer text-gray-600 hover:text-gray-800 duration-300"
                        onClick={() => setOpen4(false)}
                      />
                    </div>

                    {/* Image Bar */}
                    <div className="flex flex-col lg:flex-row w-full pt-8 bg-white px-4 lg:px-8 gap-6 lg:gap-8">
                      <div className="w-full lg:w-[50%] relative flex justify-center lg:justify-start">
                        <img
                          src="/assets/belhopt.png"
                          alt=""
                          className="w-full lg:w-[520px] h-[250px] sm:h-[350px] object-cover rounded-2xl duration-300 hover:scale-105"
                        />
                        <div className="flex items-center justify-center text-white mr-3 w-32 h-7 font-medium bg-green-500 rounded-2xl gap-1 absolute top-64 sm:top-76 left-4">
                          <div className="h-2 w-2 rounded-full bg-white animate-pulse"></div>
                          Live Platform
                        </div>
                      </div>

                      <div className="flex flex-col gap-4 lg:gap-5 w-full lg:w-[50%]">
                        <div className="flex gap-2 items-center">
                          <div className="relative rounded-full h-6 w-6 border-2 p-[3px] border-primary flex items-center justify-center">
                            <div className="relative rounded-full h-4 w-4 border-2 p-[2px] border-primary flex items-center justify-center">
                              <div className="relative rounded-full h-2 w-2 border-2 p-[1px] border-primary flex items-center justify-center"></div>
                            </div>
                          </div>
                          <h2 className="text-xl sm:text-2xl font-bold text-black">
                            Project Overview
                          </h2>
                        </div>

                        <div className="flex flex-col gap-4">
                          <p className="text-gray-700 text-base sm:text-lg">
                            BellHopt is a pre-arrival grocery booking platform
                            designed for Airbnb customers in the US. The
                            platform enables travelers to book groceries before
                            arriving at their accommodations, ensuring their
                            food and essentials are ready upon arrival. The
                            system includes a comprehensive customer-facing web
                            application, a separate driver mobile application,
                            automated email marketing campaigns, and order
                            management workflows. The platform integrates with
                            Airbnb booking data to provide seamless grocery
                            pre-booking experience.
                          </p>
                          <p className="p-4 sm:p-[24px] h-auto bg-sky-50 rounded-2xl border border-sky-200 hover:shadow-xl font-medium text-gray-800">
                            <span className="text-primary">
                              Key Achievement:
                            </span>
                            Developed pre-arrival grocery booking platform for
                            Airbnb customers, enabling them to pre-book
                            groceries before arriving at accommodations with
                            automated email marketing and driver management
                            system.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Challenges & Solutions */}
                    <div className="flex px-4 lg:px-8 gap-2 mt-8">
                      <GoLightBulb size={25} className="text-primary" />
                      <h3 className="font-bold text-xl sm:text-2xl gap-2 mb-6 text-black">
                        Challenges & Solutions
                      </h3>
                    </div>

                    <div className="flex flex-col gap-6 px-4 lg:px-8">
                      {challenges4.map((item, index) => (
                        <div key={index}>
                          <div className="border border-gray-200 rounded-2xl border-l-4 border-l-primary h-auto w-full cursor-pointer shadow shadow-sm hover:shadow-lg duration-300 py-4">
                            <div className="p-4 sm:p-6 pt-10">
                              <h4 className="text-lg sm:text-xl font-bold mb-3">
                                {item.title}
                              </h4>

                              <p className="text-red-600 font-semibold mb-2">
                                Problem:
                              </p>
                              <p className="text-gray-700 mb-2">
                                {item.problem}
                              </p>

                              <p className="text-green-600 font-semibold mb-2">
                                Solution:
                              </p>
                              <p className="text-gray-700">{item.solution}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Key Results */}
                    <div className="mt-10 px-4 lg:px-8">
                      <div className="flex gap-2 items-center mb-4">
                        <FaArrowTrendUp size={20} className="text-primary" />
                        <h3 className="text-xl sm:text-2xl font-bold text-black">
                          Key Results
                        </h3>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {data4.map((item, index) => (
                          <div
                            key={index}
                            className="p-4 rounded-xl bg-sky-50 border border-sky-100 shadow hover:shadow-lg cursor-pointer w-full sm:w-[530px] h-[80px]"
                          >
                            <p className="text-gray-700 font-medium">{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technologies Stack */}
                    <div className="mt-6 px-4 lg:px-8">
                      <h3 className="text-xl sm:text-2xl font-bold mb-6 text-black">
                        Technologies Stack
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {stackData4.map((item, index) => (
                          <div
                            key={index}
                            className="w-full sm:w-[520px] h-[135px] bg-sky-50 border border-sky-100 p-5 rounded-2xl shadow hover:shadow-lg cursor-pointer"
                          >
                            <p className="font-bold mb-2 text-primary">
                              {item.title}
                            </p>
                            <p className="text-gray-700">{item.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 px-4 lg:px-8 my-8">
                      <button className="flex items-center justify-center gap-2 text-sm sm:text-base bg-primary/85 w-full sm:w-36 h-[36px] text-white rounded-xl cursor-pointer hover:scale-105 duration-300 hover:bg-primary">
                        <FaArrowUpRightFromSquare />
                        Visit Live Site
                      </button>
                      <button
                        onClick={() => setOpen4(false)}
                        className="flex items-center justify-center gap-2 text-sm sm:text-base bg-gray-200 w-full sm:w-24 h-[36px] text-black rounded-xl cursor-pointer hover:bg-gray-300 duration-300"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right side >>> Image */}
          <div
            className="
    w-full lg:w-[51%] h-auto
    md:mr-0 lg:mr-20
    bg-gray-100
    flex flex-col gap-5 pt-4
    items-center lg:items-end
    rounded-3xl
    overflow-hidden
    cursor-pointer
    duration-500 ease-in-out
    hover:bg-gradient-to-t
    hover:from-gray-400
    hover:to-gray-200
    group
  "
          >
            <div className="flex items-center justify-center text-white font-medium mr-3 w-[60px] h-[28px] bg-green-500 rounded-2xl gap-1">
              <div className="h-2 w-2 rounded-full bg-white animate-pulse"></div>
              Live
            </div>

            <div className="flex items-center pt-5 pb-24 w-full justify-center group-hover:-translate-y-2 group-hover:scale-105 duration-300">
              <img
                src="/assets/belhopt.png"
                alt=""
                className="flex items-center justify-center h-full w-full max-w-lg lg:max-w-none duration-300 hover:scale-105 shadow shadow-2xl object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecentProjects;
