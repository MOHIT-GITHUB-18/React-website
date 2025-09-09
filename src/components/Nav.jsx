import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Nav = () => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const options = { hour: "2-digit", minute: "2-digit", second: "2-digit" };
      const delhiTime = new Intl.DateTimeFormat("en-IN", {
        ...options,
        timeZone: "Asia/Kolkata",
      }).format(new Date());

      setTime(delhiTime);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="h-screen w-screen flex items-center justify-between flex-col">
        {/* Top */}
      <div className="top h-[12vh] w-full flex items-center justify-between px-4 md:px-8 text-2xl sm:text-3xl md:text-5xl">
        <div className="logo">
          <Link to={"/"}>
            <span className="cursor-pointer">K72</span>
          </Link>
        </div>
        <div className="exit">
          <Link to={"/"}>
            <span className="cursor-pointer hover:text-[#d3fd50]">
              <i className="ri-close-large-fill"></i>
            </span>
          </Link>
        </div>
      </div>


      {/* Middle Nav (equal height sections with hover) */}
      <div className="h-[50vh] mid w-full flex justify-center flex-col flex-1">
        <Link to={"/project"}>
          <div className="nav-content1 flex-1 bg-neutral-950 cursor-pointer text-4xl sm:text-6xl md:text-7xl lg:text-8xl flex items-center justify-center font-medium  border-b-1 border-t-1 nav-content">
            WORK
          </div>
        </Link>
        <Link to={"/agency"}>
          <div className="nav-content2 flex-1 bg-neutral-950 cursor-pointer text-4xl sm:text-6xl md:text-7xl lg:text-8xl flex items-center justify-center font-medium  border-b-1 nav-content">
            AGENCY
          </div>
        </Link>
        <Link to={"/agency"}>
          <div className="nav-content2 flex-1 bg-neutral-950 cursor-pointer text-4xl sm:text-6xl md:text-7xl lg:text-8xl flex items-center justify-center font-medium  border-b-1 nav-content">
            CONTACT
          </div>
        </Link>
        <Link to={"/agency"}>
          <div className="nav-content2 flex-1 bg-neutral-950 cursor-pointer text-4xl sm:text-6xl md:text-7xl lg:text-8xl flex items-center justify-center font-medium  border-b-1 nav-content">
            BLOG
          </div>
        </Link>
      </div>

      {/* Bottom */}
      <div className="bottom w-full h-auto md:h-[12vh] flex flex-col md:flex-row items-center justify-between p-4 md:p-6 gap-3 md:gap-0 text-sm md:text-base">
        {/* Time */}
        <div className="time w-full md:w-[30%] flex items-center justify-center md:justify-start cursor-pointer hover:text-[#D3FD50]">
          <i className="ri-global-line"></i> Delhi_{time}
        </div>

        {/* Privacy */}
        <div className="privacy w-full md:w-[40%] flex flex-wrap md:flex-nowrap items-center justify-center gap-2 md:gap-4 text-center">
          <span className="cursor-pointer hover:text-[#D3FD50]">Privacy Policy</span>
          <span className="cursor-pointer hover:text-[#D3FD50]">Privacy Notice</span>
          <span className="cursor-pointer hover:text-[#D3FD50]">Ethics Report</span>
          <span className="cursor-pointer hover:text-[#D3FD50]">Privacy Notice</span>
        </div>

        {/* Social */}
        <div className="social w-full md:w-[30%] flex items-center justify-center md:justify-end gap-2 md:gap-3">
          {["FB", "TW", "IN", "RD"].map((s) => (
            <span
              key={s}
              className="cursor-pointer font-bold text-sm md:text-lg lg:text-xl hover:border-[#D3FD50] hover:text-[#D3FD50] border border-white p-2 px-4 rounded-full"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      </div>
    </>
  );
};

export default Nav;
