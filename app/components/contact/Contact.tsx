"use client";
import React, { useEffect, useState } from "react";
import { FaArrowUp, FaRegCalendarCheck } from "react-icons/fa";
import { LuSend } from "react-icons/lu";

const Contact = () => {
  const [showButton, setShowButton] = useState(false);
  const [calendlyLoading, setCalendlyLoading] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Inject Calendly CSS once
  useEffect(() => {
    if (!document.getElementById("calendly-css")) {
      const link = document.createElement("link");
      link.id = "calendly-css";
      link.rel = "stylesheet";
      link.href = "https://assets.calendly.com/assets/external/widget.css";
      document.head.appendChild(link);
    }
  }, []);

  // Scroll to top button logic
  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Load Calendly script
  const loadCalendlyScript = () => {
    return new Promise<void>((resolve) => {
      if ((window as any).Calendly) return resolve();

      const script = document.createElement("script");
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      script.onload = () => resolve();
      document.head.appendChild(script);
    });
  };

  // Open Calendly popup
  const openCalendly = async () => {
    setCalendlyLoading(true);
    await loadCalendlyScript();

    (window as any).Calendly?.initPopupWidget({
      url: "https://calendly.com/anaswasti12/30min",
    });

    setCalendlyLoading(false);
  };

  return (
    <div className="px-4 sm:px-6 lg:px-10 bg-white" id="contact">
      <div className="flex justify-center pt-24">
        <div className="flex items-center justify-center rounded-2xl bg-primary/40 text-primary w-[150px] h-[40px]">
          GET IN TOUCH
        </div>
      </div>

      <h1 className="text-black font-bold text-5xl text-center pt-[32px]">
        Let{"'"}s <span>Connect</span>
      </h1>

      <p className="text-lg text-gray-900 text-center text-[22px] pt-[24px]">
        Ready to bring your ideas to life? Let{"'"}s discuss how we can work
        together to <br /> create something amazing.
      </p>

      <div className="flex flex-col lg:flex-row gap-10 pt-20">
        {/* Left Side */}
        <div className="w-full flex flex-col gap-16 items-center lg:items-start">
          <div className="sm:w-full h-[350px] border border-gray-100 hover:border-primary p-6 rounded-xl shadow shadow-lg">
            <h2 className="text-2xl font-bold text-black">
              Get In <span className="text-primary">Touch</span>
            </h2>

            <p className="text-gray-700 pt-[24px] text-start text-[18px]">
              I{"'"}m always excited to discuss new opportunities, innovative
              projects, or potential collaborations. Whether you{"'"}re looking
              for a technical leader, a full-stack developer, or a mentor for
              your team, I{"'"}d love to hear from you.
              <br />
              <br />
              With expertise across <span>ride-hailing platforms</span>,
              healthcare systems, real-time architectures, and microservices, I
              build scalable, production-ready solutions.
            </p>
          </div>

          <div className="sm:w-full border border-gray-100 hover:border-primary p-6 rounded-xl shadow shadow-lg">
            <div className="flex gap-3">
              <FaRegCalendarCheck size={24} className="text-primary" />
              <div className="text-black text-xl font-semibold">
                Schedule a Call
              </div>
            </div>

            <p className="text-gray-700 pt-7">
              Prefer a direct conversation? Book a meeting through Calendly to
              discuss your project requirements and how I can help
            </p>

            <button
              onClick={openCalendly}
              className="mt-[40px] bg-primary/85 hover:bg-primary cursor-pointer w-full h-[55px] rounded-[10px] font-semibold text-white"
            >
              {calendlyLoading ? "Opening..." : "Book a Meeting"}
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="sm:w-full h-auto border border-gray-100 shadow shadow-xl hover:border-primary p-6 rounded-xl">
          <h2 className="text-2xl font-bold text-black">
            Send a <span className="text-primary">Message</span>
          </h2>

          <div className="flex flex-col sm:flex-row gap-4 px-[4px] py-[12px]">
            <div className="flex-1">
              <p className="pb-2 text-sm text-black">Name</p>
              <input
                type="text"
                placeholder="Your name"
                className="text-black placeholder-gray-500 text-lg bg-gray-50 border-2 border-gray-100 px-4 py-3 rounded-2xl focus:border-primary focus:outline-none duration-200 w-full"
              />
            </div>

            <div className="flex-1">
              <p className="pb-2 text-sm text-black">Email</p>
              <input
                type="text"
                placeholder="your@email.com"
                className="text-black placeholder-gray-500 text-lg bg-gray-50 border-2 border-gray-100 px-4 py-3 rounded-2xl focus:border-primary focus:outline-none duration-200 w-full"
              />
            </div>
          </div>

          <div className="mt-6">
            <p className="pb-2 text-sm text-black">Subject</p>
            <input
              type="text"
              placeholder="What's this about?"
              className="text-black placeholder-gray-500 text-lg bg-gray-50 border-2 border-gray-100 px-4 py-3 w-full rounded-2xl focus:border-primary focus:outline-none duration-200"
            />
          </div>

          <div className="mt-6">
            <p className="pb-2 text-sm text-black">Message</p>
            <textarea
              rows={7}
              placeholder="Tell me about Your Project"
              className="text-black placeholder-gray-500 text-lg bg-gray-50 border-2 border-gray-100 px-4 py-3 w-full rounded-2xl focus:border-primary focus:outline-none duration-200"
            />
          </div>

          <div className="flex items-center justify-center mt-6">
            <button className="bg-primary/85 hover:bg-primary w-full h-[55px] rounded-[10px] font-semibold text-white flex items-center justify-center gap-2 cursor-pointer hover:scale-105 duration-300">
              <LuSend className="text-lg" />
              <h3>Send a Message</h3>
            </button>
          </div>
        </div>
      </div>

      <div className="text-gray-300 mt-10">
        <hr />
      </div>

      <div className="py-8">
        <h5 className="text-center text-gray-800 text-[16px]">
          © 2025 Muhammad Shehroze. Built with Next.js & TypeScript.
        </h5>
      </div>

      {showButton && (
        <div
          onClick={scrollToTop}
          className="fixed bottom-5 right-5 flex justify-center items-center bg-primary h-12 w-12 rounded-full cursor-pointer hover:scale-110 duration-300"
        >
          <FaArrowUp size={18} className="text-white" />
        </div>
      )}
    </div>
  );
};

export default Contact;
