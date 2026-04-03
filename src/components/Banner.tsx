import Image from "next/image";
import React from "react";
import { FaFacebookF, FaLinkedinIn, FaGithub } from "react-icons/fa";

import { IoMail } from "react-icons/io5";

const Banner = () => {
  const socialMediaIcons = [
    {
      id: 1,
      icon: <FaFacebookF className="fa-brands-icon-styles" />,
      url: "https://www.facebook.com/",
    },
    {
      id: 2,
      icon: <FaLinkedinIn className="fa-brands-icon-styles" />,
      url: "https://www.linkedin.com/in/logaprabha-a-9a78b3211/",
    },
    {
      id: 3,
      icon: <IoMail className="fa-brands-icon-styles" />,
      url: "https://mail.google.com",
    },
    {
      id: 4,
      icon: <FaGithub className="fa-brands-icon-styles" />,
      url: "https://github.com/Loga21",
    },
  ];

  return (
    <div
      className="text-white banner"
      id="banner"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/Images/background-banner-img.png')`,
        objectFit: "contain",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100%",
      }}
    >
      <div className="md:grid md:grid-cols-12 md:items-center justify-between mx-auto">
        <div className="md:col-span-9">
          <div>
            <h1 className="text-white-500 text-2xl md:text-3xl lg:text-4xl xl:text-5xl mb-3 md:pt-0 self-center">
              Logaprabha A
            </h1>
            <h2 className="text-white-500 text-xl md:text-xl lg:text-2xl xl:text-3xl mb-3">
              I&apos;m a <span style={{ color: "#00EEFF" }}>Frontend Developer</span>
            </h2>
            <p className="font-bold mb-4 text-xs sm:text-sm md:text-base">
              As a professional web developer with nearly two years of
              experience, I specialize in HTML, CSS, JavaScript, Tailwind CSS,
              and React JS. My projects range from simple websites to complex
              web applications. My dedication to web development drives me to
              optimize performance, enhance user experience, and deliver
              exceptional results in every project.
            </p>
            <div className="lg:mt-0 block md:flex items-center social-icons-wrapper">
              <ul className="flex md:justify-center mb-3 md:mb-0">
                {socialMediaIcons.map(({ id, icon, url }) => {
                  return (
                    <li className={id !== 1 ? "mx-2" : "me-2"} key={url}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex justify-center items-center rounded-full social-icons text-dark"
                      >
                        {icon}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="sm:flex my-5 md:my-8 lg:my-5 banner-btn-container">
              <a href="/Resume.pdf" download="Logaprabha_A_Resume.pdf" className="text-gray-700 text-xs md:text-sm font-bold py-2 px-4 rounded-full download-cv-btn me-3">
                Download CV
              </a>
              <button className="text-gray-700 text-xs md:text-sm font-bold py-2 px-4 rounded-full my-works-btn mt-6 sm:mt-0" onClick={() => document.getElementById("myWorks")?.scrollIntoView({ behavior: "smooth"})}>
                My Works
              </button>
            </div>
          </div>
        </div>
        <div className="flex justify-center md:col-span-3 mx-auto pt-8 md:pt-0">
          <Image
            src="/Images/web-dev.png"
            alt="web-dev-img"
            className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 xl:w-64 xl:h-64 rounded-full"
            width={500}
            height={500}
          />
        </div>
      </div>
    </div>
  );
};

export default Banner;
