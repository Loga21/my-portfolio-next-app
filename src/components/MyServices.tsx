import React from 'react';
import { VscGlobe } from 'react-icons/vsc';
import { FaCode } from 'react-icons/fa';
import { ImGit } from 'react-icons/im';
import { FaLaptopCode } from 'react-icons/fa6';
import { AiOutlineApi } from 'react-icons/ai';

const MyServices = () => {
    const services = [
        {
            service: "Website Development",
            icon: <VscGlobe className='text-4xl lg:text-5xl service-icon' style={{color: "#00EEFF"}}/>
        },
        {
            service: "JavaScript Frameworks and Libraries",
            icon: <FaCode className='text-4xl lg:text-5xl service-icon' style={{color: "#00EEFF"}}/>
        },
        {
            service: "API Integration",
            icon: <AiOutlineApi className='text-4xl lg:text-5xl service-icon' style={{color: "#00EEFF"}}/>
        },
        {
            service: "Performance Optimization",
            icon: <FaLaptopCode className='text-4xl lg:text-5xl service-icon' style={{color: "#00EEFF"}}/>
        },
        {
            service: "Version Control",
            icon: <ImGit className='text-4xl lg:text-5xl service-icon' style={{color: "#00EEFF"}}/>
        }
    ];
  return (
    <div
      style={{ backgroundColor: "#323946" }}
      className="my-services"
      id="myServices"
    >
      <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-center text-white">
        My <span style={{color: "#00EEFF"}}>Services</span>
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 mt-6 lg:mt-16">
        {services?.map(({service, icon}) => {
          return (
            <div
              className="rounded-lg overflow-hidden flex flex-col items-center p-12 min-h-[200px] md:min-h-[220px] service-container"
              style={{ backgroundColor: "#1F242D" }}
              key={service}
            >
              <div className="icon mb-5 md:mb-7">{icon}</div>
              <h3 className="text-base md:text-lg font-bold text-white text-center service-title">
                {service}
              </h3>
              <div className="w-10 mt-3 border-b-2 service-border" style={{borderBottomColor: "#00EEFF"}}/>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default MyServices