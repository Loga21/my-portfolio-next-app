"use client";

import React, { KeyboardEvent, useState } from "react";

export const AboutMe = () => {
  const [activeTab, setActiveTab] = useState(0);

  const details = [
    {
      buttonName: "Work Experience",
      title1: "React Js Developer",
      title2: "React Js Developer",
      title3: "Internship Trainee",
      designation1: "Programmer Analyst",
      designation2: "Programmer Analyst Trainee",
      designation3: "Intern",
      organization1: "Cognizant Technology Solutions",
      organization2: "Cognizant Technology Solutions",
      organization3: "Cognizant Technology Solutions",
      duration1: "09/2023 - Present",
      duration2: "09/2022 - 09/2023",
      duration3: "04/2022 - 09/2022",
    },
    {
      buttonName: "Educational Qualification",
      title1: "Bachelor's in Electrical and Electronics Engineering",
      title2: "Higher Secondary Certificate (HSC)",
      title3: "Secondary School Certificate (SSC)",
      institue1: "VSB College of Engineering",
      institue2: "Mariammal Girls Higher Secondary School",
      institue3: "G.K.N Higher Secondary School",
      duration1: "2018 - 2022",
      duration2: "2016 - 2018",
      duration3: "2015 - 2016",
      percentage1: "8.35",
      percentage2: "92",
      percentage3: "95",
    },
    // {
    //   buttonName: 'Personal Details',
    //   name: 'Logaprabha A',
    //   email: 'logaprabhaannadurai@gmail.com',
    //   phone: '+91 8300609546'
    // },
  ];

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (e.key === "Enter" || e.key === " ") handleDetails(index);
  }

  function handleDetails(index: number) {
    setActiveTab(index);
  }

  return (
    <div
      className="about-me"
      id="aboutMe"
      style={{ backgroundColor: "#323946" }}
    >
      <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-center text-white">
        About <span style={{ color: "#00EEFF" }}>Me</span>
      </h2>
      <div className="lg:grid grid-cols-12 gap-10 mt-6 lg:mt-16">
        <div className="col-span-7">
          <p className="text-white text-base md:text-lg about-me-content">
            Proficient in crafting responsive web solutions with React.js,
            JavaScript, and CSS. Experienced in Agile methodologies and
            committed to delivering top-notch user interfaces.
          </p>
          <div className="text-white md:text-lg mt-6 mb-10 lg:mt-8 lg:mb-0 font-semibold">
            <p className="my-2">
              <span style={{ color: "#00EEFF" }}>Name:</span> Logaprabha A
            </p>
            <p className="my-2 break-all">
              <span style={{ color: "#00EEFF" }}>E-mail:</span>{" "}
              <a
                href="mailto:logaprabhaannadurai@gmail.com"
                className="underline"
              >
                logaprabhaannadurai@gmail.com
              </a>
            </p>
            <p className="my-2">
              <span style={{ color: "#00EEFF" }}>Phone:</span>{" "}
              <a href="tel:+918300609546" className="underline">
                +91 8300609546
              </a>
            </p>
          </div>
        </div>
        <div className="mt-8 lg:mt-0 col-span-5">
          <div className="flex about-me-button-wrapper overflow-x-auto whitespace-nowrap">
            {details.map((detail, index) => {
              return (
                <button
                  className={`${
                    activeTab === index
                      ? "about-me-active-btn"
                      : "text-white  hover:text-white about-me-btn"
                  } font-bold py-1 focus:outline-none ${
                    index === 0 ? "me-8" : ""
                  } shrink-0 lg:grow text-xl`}
                  onClick={() => handleDetails(index)}
                  key={detail?.buttonName}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                >
                  {detail?.buttonName}
                </button>
              );
            })}
          </div>
          <div className="mt-4 lg:mt-8">
            {details[activeTab]?.title1 && (
              <h3 className="font-semibold" style={{ color: "#00EEFF" }}>
                {details[activeTab]?.title1}
              </h3>
            )}
            <div className="text-white md:text-sm mb-3">
              {(details[activeTab]?.institue1 ||
                details[activeTab]?.designation1) && (
                <p>{`${
                  details[activeTab]?.institue1 ? "Institue" : "Designation"
                }: ${
                  details[activeTab]?.institue1 ??
                  details[activeTab]?.designation1
                }`}</p>
              )}
              {(details[activeTab]?.percentage1 ||
                details[activeTab]?.organization1) && (
                <p>{`${
                  details[activeTab]?.percentage1
                    ? "Percentage"
                    : "Organization"
                }: ${
                  details[activeTab]?.percentage1 ??
                  details[activeTab]?.organization1
                }`}</p>
              )}
              {details[activeTab]?.duration1 && (
                <p>Duration: {details[activeTab]?.duration1}</p>
              )}
            </div>
            {details[activeTab]?.title2 && (
              <h3 className="font-semibold" style={{ color: "#00EEFF" }}>
                {details[activeTab]?.title2}
              </h3>
            )}
            <div className="text-white md:text-sm mb-3">
              {(details[activeTab]?.institue2 ||
                details[activeTab]?.designation2) && (
                <p>{`${
                  details[activeTab]?.institue2 ? "Institue" : "Designation"
                }: ${
                  details[activeTab]?.institue2 ??
                  details[activeTab]?.designation2
                }`}</p>
              )}
              {(details[activeTab]?.percentage2 ||
                details[activeTab]?.organization2) && (
                <p>{`${
                  details[activeTab]?.percentage2
                    ? "Percentage"
                    : "Organization"
                }: ${
                  details[activeTab]?.percentage2 ??
                  details[activeTab]?.organization2
                }`}</p>
              )}
              {details[activeTab]?.duration2 && (
                <p>Duration: {details[activeTab]?.duration2}</p>
              )}
            </div>
            {details[activeTab]?.title3 && (
              <h3 className="font-semibold" style={{ color: "#00EEFF" }}>
                {details[activeTab]?.title3}
              </h3>
            )}
            <div className="text-white md:text-sm mb-3">
              {(details[activeTab]?.institue3 ||
                details[activeTab]?.designation3) && (
                <p>{`${
                  details[activeTab]?.institue3 ? "Institue" : "Designation"
                }: ${
                  details[activeTab]?.institue3 ??
                  details[activeTab]?.designation3
                }`}</p>
              )}
              {(details[activeTab]?.percentage3 ||
                details[activeTab]?.organization3) && (
                <p>{`${
                  details[activeTab]?.percentage3
                    ? "Percentage"
                    : "Organization"
                }: ${
                  details[activeTab]?.percentage3 ??
                  details[activeTab]?.organization3
                }`}</p>
              )}
              {details[activeTab]?.duration3 && (
                <p>Duration: {details[activeTab]?.duration3}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
