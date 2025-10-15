import React, { useRef, useState } from "react";
import { Link } from "react-scroll";
import "./Navbar.css";
import menu_open from "../../assets/menu_open.svg";
import menu_close from "../../assets/menu_close.svg";

const Navbar = () => {
  const [active, setActive] = useState("home");
  const menuRef = useRef();

  const openMenu = () => {
    menuRef.current.style.right = "0";
  };
  const closeMenu = () => {
    menuRef.current.style.right = "-350px";
  };

  return (
    <div className="navbar">
      <div className="name">
        Siddharth<div className="dot">.</div>
      </div>

      <img src={menu_open} onClick={openMenu} alt="" className="nav-mob-open" />
      <ul ref={menuRef} className="nav-menu">
        <img
          src={menu_close}
          alt=""
          onClick={closeMenu}
          className="nav-mob-close"
        />
        <li>
          <Link
            to="home"
            smooth={true}
            duration={500}
            onSetActive={() => setActive("home")}
            className={active === "home" ? "active" : ""}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="about"
            smooth={true}
            duration={500}
            onSetActive={() => setActive("about")}
            className={active === "about" ? "active" : ""}
          >
            About Me
          </Link>
        </li>
        <li>
          <Link
            to="projects"
            smooth={true}
            duration={500}
            onSetActive={() => setActive("services")}
            className={active === "services" ? "active" : ""}
          >
            My Work
          </Link>
        </li>
        <li>
          <Link
            to="contact"
            smooth={true}
            duration={500}
            onSetActive={() => setActive("contact")}
            className={active === "contact" ? "active" : ""}
          >
            Contact
          </Link>
        </li>
      </ul>

      <a
        href="https://wa.me/918923271161"
        target="_blank"
        rel="noopener noreferrer"
        style={{ textDecoration: "none" }} // removes blue underline
      >
        <div className="nav-connect" style={{color:"white"}}>Connect With Me</div>
      </a>
    </div>
  );
};

export default Navbar;
