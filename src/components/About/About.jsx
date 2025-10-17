import React from "react";
import "./About.css";
import profile_img from "../../assets/profile_img.webp";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 2, ease: "easeOut" }}
      className="p-10 bg-gray-900 text-white rounded-2xl my-10 about"
      id="about"
    >
      
        <div className="about-title">
          <h1>About Me</h1>
        </div>
        <div className="about-sections">
          <div className="about-left">
            <img src={profile_img} alt="" />
          </div>
          <div className="about-right">
            <div className="about-para">
              <p>
                Hey there! I&rsquo;m <strong>Siddharth Naudiyal</strong>, a
                passionate
                <strong> Front-End Developer</strong> who loves crafting
                beautiful and interactive web experiences. I enjoy blending{" "}
                <strong>design </strong> and
                <strong> logic</strong> to build smooth, user-centered
                interfaces.
              </p>
              <p>
                When I&rsquo;m not coding, you&rsquo;ll find me exploring new
                design trends, training at the gym, or working on projects that
                push my creativity further.
              </p>
            </div>
            <div className="about-skills">
              <div className="about-skill">
                HTML & CSS
                <hr style={{ width: "50%" }} />
              </div>
              <div className="about-skill">
                JavaScript
                <hr style={{ width: "70%" }} />
              </div>
              <div className="about-skill">
                React
                <hr style={{ width: "60%" }} />
              </div>
              <div className="about-skill">
                Next Js
                <hr style={{ width: "50%" }} />
              </div>
            </div>
          </div>
        </div>
      
    </motion.div>
  );
};

export default About;
