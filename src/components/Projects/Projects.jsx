import React from "react";
import "./Projects.css";
import TYD from "../../assets/project-img/TYD.webp";
import HappyHamper from "../../assets/project-img/HappyHamper.webp";
import Portfolio from "../../assets/project-img/MyPortfolio.webp";
import Raindrop from "../../assets/project-img/Raindrop.webp";

const Projects = () => {
  const projects = [
    {
      title: "Theme Your Dream",
      description:
        "A responsive event planning website with booking and contact features.",
      img: TYD,
      github: "https://github.com/thesidsupreme/Theme-your-dream-website",
      live: "https://www.themeyourdream.com",
    },
    {
      title: "Happy Hamper",
      description:
        "A front-end e-commerce UI showcasing products and cart design without a backend.",
      img: HappyHamper,
      live: "https://happy-hamper.netlify.app/",
      github: "https://github.com/thesidsupreme/raindrop-player",
    },
    {
      title: "Raindrop Player",
      description:
        "A minimal music player web app with smooth controls and clean design.",
      img: Raindrop,
      github: "https://github.com/thesidsupreme/raindrop-player",
    },
    {
      title: "Portfolio Website",
      description:
        "My personal portfolio showcasing projects, skills, and achievements.",
      img: Portfolio,
      github: "https://github.com/thesidsupreme/Portfolio",
    },
  ];  

  return (
    <section className="projects-section" id="projects">
      <h2 className="projects-heading">My Work</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-image-container">
              <img
                src={project.img}
                alt={project.title}
                className="project-image"
              />
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-buttons">
                <div className="btn1">

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer "
                  >
                    Live Demo
                  </a>
                )}
                </div>
                <div className="btn2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
