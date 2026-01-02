"use client";
import React, { useState } from "react";
import { CiMail } from "react-icons/ci";
import { FiGithub } from "react-icons/fi";
import { LuLinkedin } from "react-icons/lu";
import { PiDownloadSimpleBold } from "react-icons/pi";
import { HiX } from "react-icons/hi";
import { MdMenuOpen } from "react-icons/md";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Ride Hailing", href: "#ride-hailing" },
  { name: "Contact", href: "#contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  return (
    <header className="fixed w-full top-0 left-0  z-50 bg-white backdrop-blur-md shadow-md cursor-pointer">
      <div className="mx-auto  w-full flex items-center justify-between h-[80px] px-6">
        {/* Logo */}
        <div className="relative group ml-3 h-[52px] w-[52px] rounded-2xl bg-white text-primary font-bold text-2xl border-2 border-primary cursor-pointer flex items-center justify-center">
          MS
          {/* Dot */}
          <span className="absolute -top-[5px] -right-[7px] h-2 w-2 rounded-full bg-primary opacity-0 scale-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100"></span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8">
          {navLinks.map((item) => (
            <a
              href={item.href}
              key={item.href}
              onClick={() => setActive(item.href)}
              className={`text-gray-800 hover:text-primary transition-colors duration-300 ${
                active === item.href ? "text-primary font-medium" : ""
              }`}
            >
              <div className="font-[600]">
                {item.name}
              </div>
            </a>
          ))}
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-6 mr-6">
          {/* Desktop Icons */}
          <div className="hidden md:flex gap-4">
            <a href="https://github.com/shehroze321" target="_blank">
              <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-gray-100 hover:bg-primary hover:text-white text-black transition duration-300">
                <FiGithub size={19} />
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/muhammad-shehroze/"
              target="_blank"
            >
              <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-gray-100 hover:bg-primary hover:text-white text-black transition duration-300">
                <LuLinkedin size={19} />
              </div>
            </a>

            <div className="flex items-center justify-center h-[42px] w-[42px] rounded-xl bg-gray-100 hover:bg-primary hover:text-white text-black transition duration-300">
              <CiMail size={19} />
            </div>
          </div>

          {/* Resume Button (Desktop) */}
          <a
            href="/resume.pdf"
            download
            className="hidden md:flex items-center gap-2 bg-primary/85 hover:bg-primary h-10 text-white px-4 py-2 rounded-lg font-medium hover:scale-105 duration-300"
          >
            <PiDownloadSimpleBold size={18} />
            Resume
          </a>

          {/* Hamburger (Mobile) */}
          <div
            className="md:hidden text-3xl text-primary cursor-pointer"
            onClick={() => setOpen(!open)}
          >
            {open ? <HiX /> : <MdMenuOpen className="text-4xl" />}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden shadow-md px-6 py-6 flex flex-col gap-6">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-gray-900 text-lg font-medium hover:text-primary"
              onClick={() => setOpen(false)}
            >
              {item.name}
            </a>
          ))}

          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-2 bg-primary/85 hover:bg-primary h-10 text-white px-4 py-2 rounded-lg font-medium"
          >
            <PiDownloadSimpleBold size={18} />
            Resume
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
