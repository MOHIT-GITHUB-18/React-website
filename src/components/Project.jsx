import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Project = () => {
  const projects = [
    {
      img: "https://i.pinimg.com/736x/3d/f6/d3/3df6d3ca8d5542219f68343af925a963.jpg",
      title: "PORTFOLIO WEBSITE",
    },
    {
      img: "https://i.pinimg.com/736x/38/0e/c8/380ec83ae3e563916830b00dfe65aa6e.jpg",
      title: "E-COMMERCE STORE",
    },
    {
      img: "https://i.pinimg.com/736x/83/e7/35/83e735785e2a170196dff22526a7e447.jpg",
      title: "MUSIC APP",
    },
    {
      img: "https://i.pinimg.com/736x/32/52/f4/3252f46cd339b0948dbd95f337194b81.jpg",
      title: "PORTFOLIO WEBSITE",
    },
    {
      img: "https://i.pinimg.com/1200x/0d/86/7d/0d867d976ba2a76314b36f8354ece17a.jpg",
      title: "BLOG PLATFORM",
    },
    {
      img: "https://i.pinimg.com/736x/ea/f4/2b/eaf42bb232cecbcd0c369d9f1e62ffd5.jpg",
      title: "TRAVEL WEBSITE",
    },
    {
      img: "https://i.pinimg.com/736x/56/1b/a8/561ba83810d3110501e1b4282d64330f.jpg",
      title: "MUSIC APP",
    },
    {
      img: "https://i.pinimg.com/736x/2d/f1/73/2df173da1fe41fd631d53e00c9517c1f.jpg",
      title: "TRAVEL WEBSITE",
    },
    {
      img: "https://i.pinimg.com/736x/a2/77/1c/a2771cad39fe0f29f4c3462e53db9cc9.jpg ",
      title: "PORTFOLIO WEBSITE",
    },
    {
      img: "https://i.pinimg.com/736x/1d/a7/c0/1da7c0e9045390f8da87ccc8009e8c9e.jpg",
      title: "E-COMMERCE STORE",
    },
  ];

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
      <div className="w-screen h-screen overflow-auto bg-[#ddd] text-black project-container">
        <div className="nav w-screen h-[10%] flex items-center justify-between p-3 text-4xl mb-20">
          <Link to={"/"}>
            <span className="cursor-pointer">K72</span>
          </Link>
          <Link to={"/nav"}>
            <span className="cursor-pointer">
              <i className="ri-menu-3-line"></i>
            </span>
          </Link>
        </div>

        {/* Heading */}
        <div className="project-heading h-[35%] text-[15vw] flex items-end">
          <div className="heading pl-10">PROJECTS</div>
        </div>

        {/* Gallery */}
        <div className="project-gallery grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
          {projects.map((project, i) => (
            <div
              key={i}
              className="project-images relative overflow-hidden hover:rounded-[50px] rounded-xl duration-100 ease-linear cursor-pointer group"
            >
              {/* Image */}
              <img
                className="w-full h-[70vh] object-cover transition-transform duration-300 ease-in-out group-hover:scale-110 group-hover:brightness-100"
                src={project.img}
                alt={project.title}
              />

              {/* Overlay Text */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-white text-[3vw] font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="border-3 border-[#ffffffbe] px-4 p-2 rounded-[100px] heading">
                  {project.title}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="footer w-screen min-h-[60vh] bg-black text-white flex flex-col items-center justify-between">
          <div className="footer-top w-full h-auto flex flex-col md:flex-row items-center justify-between px-5 md:px-10 py-5 gap-5">
            <div className="flex gap-3 md:gap-5 flex-wrap justify-center">
              <span className="cursor-pointer hover:border-[#D3FD50] hover:text-[#D3FD50] text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl border-2 md:border-3 font-medium border-white p-2 px-4 md:px-5 rounded-[100px]">
                FB
              </span>
              <span className="cursor-pointer hover:border-[#D3FD50] hover:text-[#D3FD50] text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl border-2 md:border-3 font-medium border-white p-2 px-4 md:px-5 rounded-[100px]">
                TW
              </span>
              <span className="cursor-pointer hover:border-[#D3FD50] hover:text-[#D3FD50] text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl border-2 md:border-3 font-medium border-white p-2 px-4 md:px-5 rounded-[100px]">
                IN
              </span>
              <span className="cursor-pointer hover:border-[#D3FD50] hover:text-[#D3FD50] text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl border-2 md:border-3 font-medium border-white p-2 px-4 md:px-5 rounded-[100px]">
                RD
              </span>
            </div>
            <div>
              <span className="cursor-pointer hover:border-[#D3FD50] hover:text-[#D3FD50] text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl border-2 md:border-3 border-white p-2 px-4 md:px-5 rounded-[100px] font-medium">
                CONTACT<i className="ri-heart-3-fill"></i>
              </span>
            </div>
          </div>

          <div className="footer-bottom w-full h-auto flex flex-col sm:flex-row items-center justify-between px-5 py-3 gap-3 text-sm sm:text-base">
            <span>
              <i className="ri-global-line"></i> Delhi_{time}
            </span>

            <div className="privacy w-full sm:w-[60%] flex flex-wrap items-center justify-center gap-3">
              <span className="cursor-pointer">Privacy Policy</span>
              <span className="cursor-pointer">Privacy Notice</span>
              <span className="cursor-pointer">Ethics report</span>
              <span className="cursor-pointer">Privacy Notice</span>
            </div>

            <span
              className="cursor-pointer"
              onClick={() => {
                document.querySelector(".project-container")?.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
            >
              BACK TO TOP
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Project;
