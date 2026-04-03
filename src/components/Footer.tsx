import React from "react";

const Footer = () => {
  return (
    <nav className="footer" id="footer" style={{ backgroundColor: "#1F242D" }}>
      <div className="sm:flex justify-between mx-auto items-center py-6 sm:py-6 h-30 sm:h-20">
        <div className="flex justify-center items-center">
          <div className="text-white text-sm font-bold text-center sm:text-start">
            Logaprabha A
          </div>
        </div>
        <div className="flex justify-center items-center pt-2 sm:pt-0">
          <div className="text-white text-sm font-bold text-center">&copy; {new Date().getFullYear()} All Rights Reserved</div>
        </div>
      </div>
    </nav>
  );
};

export default Footer;
