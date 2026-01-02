import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import CareerTimeline from "./components/about/CareerTimeline";
import CorsValues from "./components/CorsValues";
import Core from "./components/Core";
import RecentProjects from "./components/Projects/RecentProjects";
import Touch from "./components/Projects/Touch";
import Ride from "./components/ride/Ride";
import Contact from "./components/contact/Contact";

const HomePage = () => {
  return (
    <div>
      <Header />
      <Hero />
      <CareerTimeline />
      <CorsValues />
      <Core />
      <RecentProjects />
      <Touch />
      <Ride />
      <Contact />
    </div>
  );
};

export default HomePage;
