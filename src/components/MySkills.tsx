import React from "react";

const MySkills = () => {
  const skills = [
    {
      skill: "HTML5",
      percentage: "80",
    },
    {
      skill: "CSS, SCSS, Bootstrap, Tailwind CSS",
      percentage: "70",
    },
    {
      skill: "Java Script",
      percentage: "70",
    },
    {
      skill: "React JS",
      percentage: "70",
    },
    {
      skill: "State Management(Context API, Redux)",
      percentage: "70",
    },
    {
      skill: "Node JS",
      percentage: "30",
    },
    {
      skill: "ADA, Web Accessibility",
      percentage: "40",
    },
    {
      skill: "GIT",
      percentage: "70",
    },
  ];
  return (
    <div className="my-skills" id="mySkills" style={{backgroundColor: "#1F242D"}}>
      <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-center text-white">
        My <span style={{ color: "#00EEFF" }}>Skills</span>
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-5 mt-7 lg:mt-16">
        {skills?.map(({ skill, percentage }) => {
          return (
            <div key={skill}>
              <div className="flex mt-1 mb-2 items-center justify-between">
                <span className="text-sm md:text-lg font-semibold text-white">
                  {skill}
                </span>
                <span className="text-sm md:text-lg font-semibold text-white">
                  {percentage}%
                </span>
              </div>
              <div className="bg-gray-200 rounded-full mb-4">
                <div
                  className="h-2 rounded-full"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: "#00EEFF",
                  }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MySkills;
