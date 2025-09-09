import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { div } from "framer-motion/client";

const members = [
  {
    name: "KR$NA SHARMA",
    role: "COPYWRITER",
    img: "https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg",
  },
  {
    name: "RAFTAAR VERMA",
    role: "UI/UX DESIGNER",
    img: "https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg",
  },
  {
    name: "SEEDHE MAUT KHAN",
    role: "FRONTEND DEV",
    img: "https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg",
  },
  {
    name: "MC STAN PATEL",
    role: "GRAPHIC DESIGNER",
    img: "https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg",
  },
  {
    name: "DIVINE SINGH",
    role: "MUSIC PRODUCER",
    img: "https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg",
  },
  {
    name: "EMIWAY JOSHI",
    role: "CONTENT STRATEGIST",
    img: "https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg",
  },
  {
    name: "BRODHA V NAIR",
    role: "VIDEO EDITOR",
    img: "http://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg",
  },
];

const Agency = () => {
  const [selected, setSelected] = useState("");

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
    <div className="agency-container h-[100vh] w-screen overflow-auto">
      <div className="min-h-screen w-screen bg-[#ddd] text-black flex flex-col items-center">
        {/* Nav */}
        <div className="nav w-screen flex items-center justify-between p-3 text-4xl text-black mb-20">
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
        <div className="agency-heading flex items-center justify-center flex-col">
          <div className="text-[20vw] heading text-center">OUR TEAM</div>
          <span className="text-[5vw]">OUR FAMILY</span>
        </div>
        {/* Infinite scrolling carousel with overlay */}
        <div className="relative w-full overflow-hidden mt-10">
          <motion.div
            className="flex gap-5"
            animate={{ x: ["0%", "-100%"] }}
            transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
          >
            <img
              src="https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg"
              alt="team"
              className="w-[22vw] animated-img rounded-xl"
            />
            <img
              src="https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg"
              alt="team"
              className="w-[22vw] animated-img rounded-xl"
            />
            <img
              src="https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg"
              alt="team"
              className="w-[22vw] animated-img rounded-xl"
            />
            <img
              src="https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg"
              alt="team"
              className="w-[22vw] animated-img rounded-xl"
            />
            <img
              src="https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg"
              alt="team"
              className="w-[22vw] animated-img rounded-xl"
            />
            <img
              src="https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg"
              alt="team"
              className="w-[22vw] animated-img rounded-xl"
            />
            <img
              src="http://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg"
              alt="team"
              className="w-[22vw] animated-img rounded-xl"
            />
            <img
              src="https://k72.ca/uploads/teamMembers/MyleneS_480x640-480x640.jpg"
              alt="team"
              className="w-[22vw] animated-img rounded-xl"
            />
          </motion.div>

          {/* Overlay */}
          <div className="absolute inset-0 agency-image-overlay pointer-events-none"></div>
        </div>
        {/* New members */}
        <div className="pt-20">
  <h1 className="text-[12vw] sm:text-[10vw] heading text-center mb-10">
    NEW MEMBER
  </h1>

  {/* IKKA */}
  <div className="min-h-screen w-screen flex flex-col md:flex-row items-center justify-between p-5 md:p-10 gap-10">
    {/* Name + Role */}
    <span className="w-full md:w-[33%] flex flex-col items-center md:items-start text-center md:text-left">
      <h2 className="heading text-[14vw] sm:text-[12vw] md:text-[10vw] leading-none mb-2">
        IKKA
      </h2>
      <p className="text-[5vw] sm:text-[3vw] md:text-[2vw]">WEB DESIGNER</p>
    </span>

    {/* Image */}
    <span className="cursor-pointer hover:scale-105 transition ease-linear duration-200 hover:rotate-2 w-full md:w-[33%] flex items-center justify-center">
      <img
        className="h-[70vw] sm:h-[55vw] md:h-[40vw] rounded-xl object-cover"
        src="https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg"
        alt="Ikka"
      />
    </span>

    {/* Description */}
    <span className="w-full md:w-[33%] flex flex-col items-center text-center gap-3">
      <h2 className="font-medium text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed">
        "I’m Ikka, a Web Designer and excited to join the team. I enjoy creating
        clean, user-friendly designs and bringing ideas to life through modern
        web experiences. I’m looking forward to learning, collaborating, and
        contributing my creativity to our projects."
      </h2>
      <p className="bg-[#d3fd50] px-3 py-1 rounded font-medium">- IKKA</p>
    </span>
  </div>

  {/* KR$NA */}
  <div className="min-h-screen w-screen flex flex-col md:flex-row items-center justify-between p-5 md:p-10 gap-10">
    <span className="w-full md:w-[33%] flex flex-col items-center md:items-start text-center md:text-left">
      <h2 className="heading text-[14vw] sm:text-[12vw] md:text-[10vw] leading-none mb-2">
        KR$NA
      </h2>
      <p className="text-[5vw] sm:text-[3vw] md:text-[2vw]">COPYWRITER</p>
    </span>

    <span className="cursor-pointer hover:scale-105 transition ease-linear duration-200 hover:rotate-2 w-full md:w-[33%] flex items-center justify-center">
      <img
        className="h-[70vw] sm:h-[55vw] md:h-[40vw] rounded-xl object-cover"
        src="https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg"
        alt="KR$NA"
      />
    </span>

    <span className="w-full md:w-[33%] flex flex-col items-center text-center gap-3">
      <h2 className="font-medium text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed">
        "Hi, I’m KR$NA, a Copywriter and thrilled to be part of the team. I love
        crafting clear, impactful content that connects with people and enhances
        brand voice. I’m excited to collaborate, learn, and bring fresh ideas
        through words."
      </h2>
      <p className="bg-[#d3fd50] px-3 py-1 rounded font-medium">- KR$NA</p>
    </span>
  </div>

  {/* RAFTAAR */}
  <div className="min-h-screen w-screen flex flex-col md:flex-row items-center justify-between p-5 md:p-10 gap-10">
    <span className="w-full md:w-[33%] flex flex-col items-center md:items-start text-center md:text-left">
      <h2 className="heading text-[14vw] sm:text-[12vw] md:text-[10vw] leading-none mb-2">
        RAFTAAR
      </h2>
      <p className="text-[5vw] sm:text-[3vw] md:text-[2vw]">UI/UX</p>
    </span>

    <span className="cursor-pointer hover:scale-105 transition ease-linear duration-200 hover:rotate-2 w-full md:w-[33%] flex items-center justify-center">
      <img
        className="h-[70vw] sm:h-[55vw] md:h-[40vw] rounded-xl object-cover"
        src="https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg"
        alt="Raftaar"
      />
    </span>

    <span className="w-full md:w-[33%] flex flex-col items-center text-center gap-3">
      <h2 className="font-medium text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed">
        "Hi, I’m Raftaar, a UI/UX Designer joining the team with a passion for
        creating intuitive and engaging digital experiences. I enjoy turning
        complex ideas into simple, user-friendly designs and look forward to
        collaborating and building meaningful products together."
      </h2>
      <p className="bg-[#d3fd50] px-3 py-1 rounded font-medium">- RAFTAAR</p>
    </span>
  </div>
</div>

        {/* All members */}
        <div className="allmemcon flex flex-col md:flex-row w-screen min-h-screen">
  {/* Left side: members list */}
  <div className="memchild w-full bg-black text-white flex flex-col">
    {members.map((m, i) => (
      <div
        key={i}
        onMouseEnter={() => setSelected(m)}
        onMouseLeave={() => setSelected("")}
        className={`cursor-pointer w-full py-6 border-b border-white flex items-start px-6 transition-all duration-300
          ${
            selected.name === m.name
              ? "bg-[#d3fd50] text-black"
              : "hover:bg-[#d3fd50] hover:text-black"
          }`}
      >
        <div className="flex flex-col">
          <span className="role text-sm md:text-[1.2vw]">{m.role}</span>
          <span className="name text-2xl md:text-[3vw] heading">{m.name}</span>
        </div>
      </div>
    ))}
  </div>

  {/* Right side: animated image */}
  <div className="memchild memimg w-full flex items-center justify-center p-6">
    <AnimatePresence mode="wait">
      {selected?.img && (
        <motion.img
          key={selected.img}
          src={selected.img}
          alt={selected.name}
          className="hover-img w-[20%] h-auto object-cover rounded-xl shadow-xl"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
        />
      )}
    </AnimatePresence>
  </div>
</div>

        {/*footer */}
       <div
  className="relative footer w-screen h-[60vh] text-white flex flex-col items-center justify-between overflow-hidden"
  style={{
    backgroundImage: `url('https://images.unsplash.com/photo-1614851099511-773084f6911d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z3JhZGllbnQlMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  {/* Overlay */}
  <div className="absolute inset-0 bg-black/50 backdrop-blur-md"></div>

  {/* Content */}
  <div className="relative z-10 w-full h-full flex flex-col justify-between">
    {/* Top Section */}
    <div className="footer-top w-full h-auto flex flex-col md:flex-row items-center justify-between px-5 md:px-10 py-5 gap-5">
      <div className="flex flex-wrap gap-3 md:gap-5 justify-center">
        <span className="cursor-pointer hover:border-[#D3FD50] hover:text-[#D3FD50] text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl border-2 md:border-3 font-medium border-white p-2 px-4 md:px-5 rounded-full">
          FB
        </span>
        <span className="cursor-pointer hover:border-[#D3FD50] hover:text-[#D3FD50] text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl border-2 md:border-3 font-medium border-white p-2 px-4 md:px-5 rounded-full">
          TW
        </span>
        <span className="cursor-pointer hover:border-[#D3FD50] hover:text-[#D3FD50] text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl border-2 md:border-3 font-medium border-white p-2 px-4 md:px-5 rounded-full">
          IN
        </span>
        <span className="cursor-pointer hover:border-[#D3FD50] hover:text-[#D3FD50] text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl border-2 md:border-3 font-medium border-white p-2 px-4 md:px-5 rounded-full">
          RD
        </span>
      </div>
      <div>
        <span className="cursor-pointer hover:border-[#D3FD50] hover:text-[#D3FD50] text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl border-2 md:border-3 border-white p-2 px-4 md:px-5 rounded-full font-medium">
          CONTACT<i className="ri-heart-3-fill"></i>
        </span>
      </div>
    </div>

    {/* Bottom Section */}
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
          document.querySelector(".agency-container")?.scrollTo({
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

      </div>
    </div>
  );
};

export default Agency;
