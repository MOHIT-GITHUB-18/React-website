import React from "react";
import banner from "../assets/banner-video.mp4";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      <div className="main text-white">
        <div className="child video-container h-[100%] w-[100%] overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="h-[100vh] w-screen scale-150 video-responsive"
            src={banner}
          ></video>
        </div>
        <div className=" child content-container h-[100%] w-[100%] flex items-center justify-between flex-col p-3">
          <div className="nav w-screen flex items-center justify-between p-3 text-4xl">
            <Link to={"/"}>
              <span className="cursor-pointer">K72</span>{" "}
            </Link>
            <Link to={"/nav"}>
              <span className="cursor-pointer">
                <i class="ri-menu-3-line"></i>
              </span>
            </Link>
          </div>

          <div className="font-medium [text-shadow:2px_2px_4px_rgba(0,0,0,0.5)] text-white text-[7vw] home-heading leading-tight w-[100vw] mx-auto text-center">
            <p className="heading">
              The Spark
              <span className="inline-block align-middle rounded-full overflow-hidden shadow-lg mx-2">
                <video
                  src={banner}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="hover:w-[12vw] w-[10vw] object-cover"
                />
              </span>
              that
            </p>
            <p className="heading">Generates More</p>
            <p className="heading">Creativity.</p>
          </div>

          <div className=" flex gap-3 items-center justify-center   w-[50%]">
            <Link to={"/project"}>
              <button className="buttons hover:border-[#D3FD50] hover:text-[#D3FD50] hover:bg-[#d2fd503e] transition cursor-pointer text-white text-4xl border-3 border-[#ffffff97] p-3 px-5 rounded-[100px]">
                Projects
              </button>
            </Link>

            <Link to={"/agency"}>
              <button className="buttons hover:border-[#D3FD50] hover:text-[#D3FD50] hover:bg-[#d2fd503e] transition cursor-pointer text-white text-4xl border-3 border-[#ffffff97] p-3 px-5 rounded-[100px]">
                Agency
              </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
