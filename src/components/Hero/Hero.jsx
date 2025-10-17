import React from "react";
import "./Hero.css";
import profile_img from "../../assets/profile_img.webp";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 3, ease: "easeOut" }}
    >
      
        <div className="hero" id="home">
          <img src={profile_img} alt="profile_img" className="hero-img" />
          <h1>
            <span>I'm Siddharth Naudiyal,</span> <br />
            Software Developer based in India.
          </h1>
          <p>Designing the Web, One Page at a Time.</p>

          <div className="hero-action">
            <a
              href="https://wa.me/918923271161"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none" }} // removes blue underline
            >
              <div className="hero-connect" style={{ color: "white" }}>
                Connect With Me
              </div>
            </a>
            {/* <div className="hero-connect">Connect With Me</div> */}

            <a href="/SidResumeOct2025.pdf" download>
              <button className="hero-resume">My Resume</button>
            </a>
            {/* <div className="hero-resume">My Resume</div> */}
          </div>
        </div>

    </motion.div>
  );
};

export default Hero;
