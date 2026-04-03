"use client"

import React from "react";
import Banner from "./Banner";
import AboutMe from "./About";
import MySkills from "./MySkills";
import MyServices from "./MyServices";
import MyWorks from "./MyWorks";
import ContactMe from "./ContactMe";
import { FiArrowUpCircle } from "react-icons/fi";

const HomePage = () => {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <Banner />
      <AboutMe />
      <MySkills />
      <MyServices />
      <MyWorks />
      <ContactMe />
      <button className="fixed bottom-6 md:bottom-6 lg:bottom-5 z-10 right-3">
            <FiArrowUpCircle
              className="text-3xl lg:text-4xl up-arrow-icon"
              style={{ color: "#00EEFF" }}
              onClick={handleScrollToTop}
            />
          </button>
    </>
  );
};

export default HomePage;
