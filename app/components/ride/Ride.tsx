import { features } from "@/data";
import React from "react";
import { MdFlashOn } from "react-icons/md";

const Ride = () => {
  return (
    <>
      <div className="px-4 sm:px-6 lg:px-8 bg-white" id="ride-hailing">
        {/* Badge */}
        <div className="flex justify-center pt-12">
          <div className="flex items-center justify-center h-[40px] w-[216px] bg-primary/40 text-primary rounded-3xl">
            <div className="text-[14px] font-semibold">
              RIDE HAILING EXPERTISE
            </div>
          </div>
        </div>

        {/* Heading & Description */}
        <div>
          <h1 className="text-3xl font-bold text-center pt-5 text-black">
            Building <span className="text-primary">Large-Scale</span>{" "}
            Ride-Hailing Platforms
          </h1>
          <p className="text-center text-[17px] text-gray-900 pt-5">
            Led backend engineering for large-scale ride-hailing platforms,
            architecting real-time, <br /> event-driven microservices with
            Kafka, gRPC, and Redis. Built distributed WebSocket <br /> systems
            enabling sub-millisecond driver-rider communication for millions of
            users.
          </p>
        </div>

        {/* Boxes */}
        <div className="mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 p-2 sm:p-6">
            {features.map((feature) => (
              <div
                key={feature.id}
                className="bg-primary/10 border border-primary/20 hover:border-primary border-2 rounded-xl p-6 flex flex-col gap-4 hover:shadow-lg duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="text-3xl w-12 h-12 flex items-center justify-center bg-primary/40 rounded-xl text-white">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-black">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-gray-700 text-sm">{feature.desc}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {feature.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-primary text-xs bg-primary/20 px-2 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Ride;
