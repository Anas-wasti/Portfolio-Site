import React from "react";

const AboutMe = () => {
  return (
    <div id="about" className="pt-10">
      <div className="px-6 md:px-16 bg-white">
        <div className="flex w-full justify-center items-center">
          <span className="text-primary rounded-3xl bg-primary/40 p-2 px-5">
            ABOUT ME
          </span>
        </div>
        <h1 className="font-bold text-[48px] mt-6 leading-tight text-center text-black">
          Passionate About Building{" "}
          <span className="text-primary text-[48px]">Scalable Solutions</span>
        </h1>
        <br />
        <p className="text-center text-[22px] text-gray-900">
          With over 4 years of experience, I specialize in building scalable,
          high-performance <br /> applications and engineering reliable
          solutions that drive business growth.
        </p>
        <br />
        <br />
        {/* two---Box */}
        <div className="md:flex  gap-14 items-center justify-center">
          {/* Left side */}
          <div className="justify-center  md:w-[45%]  h-full bg-white shadow-lg hover:border-primary border-2 rounded-xl shadow shadow-gray-300 p-[20px] duration-300 hover:-translate-y-2">
            <h1 className="text-2xl font-bold text-[26px] my-2 text-black">
              My Journey
            </h1>

            <div className="font-extralight text-lg mt-4 leading-relaxed text-gray-900">
              <p>
                I started my career as a{" "}
                <span className="text-primary">MERN Stack Developer</span> and
                quickly grew into a{" "}
                <span className="text-primary">full-stack engineer</span>,
                gaining{" "}
                <span className="text-primary">end-to-end expertise</span> in
                building scalable, high-performance systems.
              </p>

              <br />

              <p>
                Over the years, I{"'"}ve worked across{" "}
                <span className="text-primary">
                  ride-hailing, healthcare, e-commerce,
                </span>{" "}
                and <span className="text-primary">streaming industries</span>,
                contributing to{" "}
                <span className="text-primary">product-driven startups</span>{" "}
                and <span className="text-primary">enterprise platforms</span>.
                Whether leading{" "}
                <span className="text-primary">backend architecture</span> or
                building{" "}
                <span className="text-primary">user-facing experiences</span>,
                my focus has remained the same: creating solutions that{" "}
                <span className="text-primary">scale</span> and deliver{" "}
                <span className="text-primary">measurable impact</span>.
              </p>

              <br />

              <p>
                At <span className="text-primary">UpRides</span>, I solved
                critical challenges like{" "}
                <span className="text-primary">
                  real-time driver-passenger matching
                </span>
                , building{" "}
                <span className="text-primary">geo-location tracking</span>{" "}
                systems that reduced wait times by 40%. I architected{" "}
                <span className="text-primary">event-driven microservices</span>{" "}
                to handle surge pricing and dynamic routing, turning{" "}
                <span className="text-primary">complex logistics</span> into
                seamless user experiences.
              </p>

              <br />

              <p>
                I{"'"}m passionate about{" "}
                <span className="text-primary">
                  building products for people, not just users
                </span>
                . Every feature I design starts with understanding real needs
                and solving practical problems that matter.
              </p>

              <br />

              <p>
                Today, I combine{" "}
                <span className="text-primary">hands-on technical depth</span>{" "}
                with <span className="text-primary">strategic thinking</span> to
                help teams <span className="text-primary">innovate faster</span>
                , scale efficiently, and build{" "}
                <span className="text-primary">products users truly love</span>.
              </p>
            </div>
          </div>

          {/* Right side */}
          <div className="justify-center h-full md:w-[45%] bg-white shadow-lg hover:border-primary border-2 rounded-xl shadow shadow-gray-300 p-[20px] duration-300 hover:-translate-y-2">
            <h1 className="text-2xl font-bold text-[26px] my-2 text-black">
              What I Bring
            </h1>

            <br />

            <div>
              <div className="flex gap-3 items-center">
                <div className="border-2 h-4 w-4 border-primary rounded-full"></div>
                <h3 className="font-semibold text-[18px] text-gray-900">
                  Full-Stack Technical Depth
                </h3>
              </div>
              <p className="ml-7 text-gray-700 text-[16px] mt-1">
                End-to-end expertise across web and mobile platforms,
                specializing in building scalable, high-performance systems for
                ride-hailing, healthcare, e-commerce, and streaming domains.
              </p>
            </div>

            <br />

            <div>
              <div className="flex gap-3 items-center">
                <div className="border-2 h-4 w-4 border-primary rounded-full"></div>
                <h3 className="font-semibold text-[18px] text-gray-900">
                  AI & System Architecture
                </h3>
              </div>
              <p className="ml-7 text-gray-700 text-[16px] mt-1">
                Experienced in designing real-time, event-driven microservices
                and integrating AI-powered automation using LangChain, Hugging
                Face, and Python to deliver intelligent, production-ready <br />
                solutions.
              </p>
            </div>

            <br />

            <div>
              <div className="flex gap-3 items-center">
                <div className="border-2 h-4 w-4 border-primary rounded-full"></div>
                <h3 className="font-semibold text-[18px] text-gray-900">
                  Growth-Focused Leadership
                </h3>
              </div>
              <p className="ml-7 text-gray-700 text-[17px] mt-1">
                Proven ability to lead cross-functional teams, optimize
                development processes, and deliver impactful results.
                Continuously evolving through hands-on system design and
                mentorship.
              </p>
            </div>

            <br />

            <div>
              <div className="flex gap-3 items-center">
                <div className="border-2 h-4 w-4 border-primary rounded-full"></div>
                <h3 className="font-semibold text-[18px] text-gray-900">
                  Mentorship & Community Impact
                </h3>
              </div>
              <p className="ml-7 text-gray-700 text-[17px] mt-1">
                As a mentor at Dev Weekends, I{"'"}ve guided 40+ aspiring
                developers from beginner level to job-ready professionals,
                helping them understand market standards, best practices, and
                real-world development workflows.
              </p>
            </div>

            <br />

            <div>
              <div className="flex gap-3 items-center">
                <div className="border-2 h-4 w-4 border-primary rounded-full"></div>
                <h3 className="font-semibold text-[18px] text-gray-900">
                  Business-Technology Alignment
                </h3>
              </div>
              <p className="ml-7 text-gray-700 text-[17px] mt-1">
                Combine technical depth with strategic product thinking to align
                engineering efforts with business goals, enabling innovation,
                scalability, and measurable success.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
