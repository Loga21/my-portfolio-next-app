"use client"

import Link from "next/link";
import React, { useEffect, useState } from "react";

const Header = () => {
  const [showNavItem, setShowNavItem] = useState(false);
  const [activeItem, setActiveItem] = useState(0);

  const navItems = [
    {
      item: "Home",
      event: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    {
      item: "About",
      event: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        e.preventDefault();
        document.getElementById("aboutMe")?.scrollIntoView({ behavior: "smooth" })
      }
    },
    {
      item: "Skills",
      event: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        e.preventDefault();
        document.getElementById("mySkills")?.scrollIntoView({ behavior: "smooth" })
      }
    },
    {
      item: "Services",
      event: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        e.preventDefault();
        document.getElementById("myServices")?.scrollIntoView({ behavior: "smooth" })
      }
    },
    {
      item: "Projects",
      event: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        e.preventDefault();
        document.getElementById("myWorks")?.scrollIntoView({ behavior: "smooth" })
      }
    },
    {
      item: "Contact",
      event: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        e.preventDefault();
        document.getElementById("contactMe")?.scrollIntoView({ behavior: "smooth" })
      }
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if(window.scrollY < 400){
        setActiveItem(0);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    }
  }, []);

  const headerNavItems = navItems.map(({ item, event }, index) => (
    <li key={item} className="ps-8 py-3 mb:pb-0 mb:ps-0">
      <Link
        href="/"
        onClick={(e) => {
          event(e);
          setActiveItem(index);
        }}
        className={`${
          activeItem === index
            ? "active-nav-item"
            : "nav-item"
        } py-1 mb:py-2`}
      >
        {item}
      </Link>
    </li>
  ));

  return (
    <nav className="text-white py-4 header" id="header" style={{ backgroundColor: "#1F242D" }}>
      <div className="mx-auto flex justify-between items-center h-10 g-6">
        <div className="text-white text-lg font-bold">MyPortfolio</div>
        <ul className="hidden md:flex md:space-x-4 lg:space-x-9">
          {headerNavItems}
        </ul>
        <div className="md:hidden">
          <button
            onClick={() => setShowNavItem(!showNavItem)}
            className="text-gray-300 hover:text-white focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={showNavItem ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>
      </div>
      <div className={`fixed inset-0 z-50 bg-gray-800 text-white transform ${showNavItem ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 md:hidden`}>
        <ul className="p-4">
          <button
            onClick={() => setShowNavItem(false)}
            className="text-gray-300 hover:text-white focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
          {headerNavItems}
        </ul>
      </div>
    </nav>
    // <nav className="text-white p-4" style={{ backgroundColor: "#1F242D" }}>
    //   <div className="container mx-auto flex justify-between items-center h-10 g-6">
    //     <div className="text-white text-lg font-bold">MyPortfolio</div>
    //     <div className="hidden md:flex space-x-9">
    //       <a href="#" className="hover:text-gray-300 text-white">Home</a>
    //       <a href="#" className="hover:text-gray-300 text-white">About</a>
    //       <a href="#" className="hover:text-gray-300 text-white">Skills</a>
    //       <a href="#" className="hover:text-gray-300 text-white">Services</a>
    //       <a href="#" className="hover:text-gray-300 text-white">Portfolio</a>
    //       <a href="#" className="hover:text-gray-300 text-white">Contact</a>
    //     </div>
    //     <div className="md:hidden">
    //       <button
    //         onClick={() => setShowNavItem(!showNavItem)}
    //         className="text-gray-300 hover:text-white focus:outline-none"
    //       >
    //         <svg
    //           className="w-6 h-6"
    //           fill="none"
    //           stroke="currentColor"
    //           viewBox="0 0 24 24"
    //           xmlns="http://www.w3.org/2000/svg"
    //         >
    //           <path
    //             strokeLinecap="round"
    //             strokeLinejoin="round"
    //             strokeWidth="2"
    //             d={showNavItem ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
    //           />
    //         </svg>
    //       </button>
    //     </div>
    //   </div>
    //   <div className={`fixed inset-0 z-50 bg-gray-800 text-white transform ${showNavItem ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 md:hidden w-1/2`}>
    //     <div className="p-4">
    //       <button
    //         onClick={() => setShowNavItem(true)}
    //         className="text-gray-300 hover:text-white focus:outline-none"
    //       >
    //         <svg
    //           className="w-6 h-6"
    //           fill="none"
    //           stroke="currentColor"
    //           viewBox="0 0 24 24"
    //           xmlns="http://www.w3.org/2000/svg"
    //         >
    //           <path
    //             strokeLinecap="round"
    //             strokeLinejoin="round"
    //             strokeWidth="2"
    //             d="M6 18L18 6M6 6l12 12"
    //           />
    //         </svg>
    //       </button>
    //       <a href="#" className="block mt-4 hover:text-gray-300 px-10 py-2">Home</a>
    //       <a href="#" className="block mt-4 hover:text-gray-300 px-10 py-2">About</a>
    //       <a href="#" className="block mt-4 hover:text-gray-300 px-10 py-2">Skills</a>
    //       <a href="#" className="block mt-4 hover:text-gray-300 px-10 py-2">Services</a>
    //       <a href="#" className="block mt-4 hover:text-gray-300 px-10 py-2">Portfolio</a>
    //       <a href="#" className="block mt-4 hover:text-gray-300 px-10 py-2">Contact</a>
    //     </div>
    //   </div>
    // </nav>
  );
};

export default Header;
