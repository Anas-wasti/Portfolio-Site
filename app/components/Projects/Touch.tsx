"use client";
import { backendData } from "@/data";
import { FaRegCircle } from "react-icons/fa";
import { IoIosArrowRoundForward } from "react-icons/io";
import { TbUsers } from "react-icons/tb";

const Touch = () => {
  return (
    <div className="bg-white">
      <>
        {/* Load More Projects >>> Button */}
        <div className="flex items-center justify-center py-12">
          <button className="inline-flex items-center justify-center bg-primary/85 hover:bg-primary font-bold rounded-2xl text-white h-[52px] w-[270px] cursor-pointer hover:scale-106 duration-300 hover:shadow-xl">
            Load More Projects
          </button>
        </div>

        <div className="w-full max-w-[1080px] h-auto pb-5 shadow-lg mx-auto mt-20 bg-white px-4 sm:px-6 lg:px-8">
          <h2 className="pt-10 text-2xl font-bold mb-5 text-center text-black">
            Interested in Working Together?
          </h2>
          <p className="text-center text-gray-900 text-lg">
            I{"'"}m always excited to take on new challenges and collaborate on
            innovative projects. <br /> Let{"'"}s discuss how we can bring your
            ideas to life.
          </p>
          {/* Get in touch */}
          <div
            className="flex items-center justify-center mt-5"
            onClick={() => {
              document.getElementById("contact")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            <button className="flex items-center justify-center gap-2 bg-primary/85 hover:bg-primary font-bold rounded-lg text-white h-[52px] w-[200px] duration-400 hover:scale-105 hover:shadow-lg cursor-pointer">
              Get in touch
              <IoIosArrowRoundForward size={22} />
            </button>
          </div>
        </div>
      </>

      {/* Key Achievements */}
      <div className="mt-20 px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-black">
          Key <span className="text-primary">Achievements</span>
        </h2>
        <p className="mx-auto text-lg text-gray-900 text-center mt-6 max-w-3xl">
          Measurable impact across technical leadership, team development, and
          business <br /> outcomes
        </p>
      </div>

      {/* 3 Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4 sm:px-6 lg:px-16 mt-16">
        {/* box 1 */}
        {backendData.map((item, index) => (
          <div
            className="border hover:border-primary border-gray-100 shadow-lg rounded-xl w-full h-auto p-5 group"
            key={index}
          >
            <h1 className="text-black text-2xl font-bold pt-5 pb-6 group-hover:text-primary">
              {item.title}
            </h1>
            {item.tasks.map((item) => (
              <div className="flex gap-3 items-start pt-2" key={item}>
                <FaRegCircle
                  size={16}
                  className="text-primary mt-2 flex-shrink-0"
                />
                <p className="text-lg text-gray-800 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Ready to Lead Section */}
      <div className="w-full max-w-[1135px] rounded-xl h-auto pb-5 hover:shadow-2xl duration-300 mt-20 mx-auto bg-white px-4 sm:px-6 lg:px-8 border hover:border-primary hover:-translate-y-1">
        <h2 className="pt-10 text-2xl font-bold pb-5 text-center text-black">
          Ready to Lead Your Next Project?
        </h2>
        <p className="text-center text-gray-900 text-lg">
          Whether you need technical leadership, team mentoring, or full-stack
          development, <br /> I{"'"}m here to help drive your project to
          success.
        </p>
        {/* Get in touch */}
        <div className="flex items-center justify-center mt-5">
          <button className="flex items-center justify-center border border-1 hover:border-primary gap-2 bg-primary font-bold rounded-lg text-white h-[52px] w-[300px] duration-300 hover:scale-105 hover:shadow-lg">
            Lets work Together
            <TbUsers size={22} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Touch;
