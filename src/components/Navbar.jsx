import { useState, useEffect } from "react";
import "./Navbar.css";
import { NavLink } from "react-router-dom";

const NAV_LINKS = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Add Blogs",
    href: "/Add_Blogs",
  },
  {
    label: "View Blogs",
    href: "/View_Blogs",
  },
];

export default function Navbar() {

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {

    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);

  }, []);

  useEffect(() => {

    const onResize = () => {

      if(window.innerWidth > 768){
        setMenuOpen(false);
      }

    };

    window.addEventListener("resize", onResize);

    return () => window.removeEventListener("resize", onResize);

  }, []);

  const createRipple = (e) => {

    const button = e.currentTarget;

    const rect = button.getBoundingClientRect();

    const circle = document.createElement("span");

    const size = Math.max(rect.width, rect.height) * 2;

    circle.style.width = `${size}px`;
    circle.style.height = `${size}px`;

    circle.style.left = `${e.clientX - rect.left - size / 2}px`;

    circle.style.top = `${e.clientY - rect.top - size / 2}px`;

    circle.classList.add("ripple");

    const ripple = button.getElementsByClassName("ripple")[0];

    if(ripple){
      ripple.remove();
    }

    button.appendChild(circle);

  };

  return (
    <>

      <div className="glow"></div>

      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>

        <NavLink to="/" className="logo">

          <span className="logo-dot"></span>

          Nexus

        </NavLink>

        <ul className="nav-links">

          {NAV_LINKS.map((link, index) => (

            <li
              key={link.label}
              style={{
                transitionDelay: `${index * 0.1}s`,
              }}
            >

              <NavLink
                to={link.href}
                className={({ isActive }) =>
                  isActive ? "active" : ""
                }
              >

                {link.label}

              </NavLink>

            </li>

          ))}

        </ul>

        <div className="nav-cta">

          <a
            href="#"
            className="btn-cta"
            onClick={createRipple}
          >

            Get Started →

          </a>

        </div>

        <button
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >

          <span></span>
          <span></span>
          <span></span>

        </button>

      </nav>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>

        {NAV_LINKS.map((link) => (

          <NavLink
            key={link.label}
            to={link.href}
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >

            {link.label}

          </NavLink>

        ))}

      </div>

    </>
  );
}