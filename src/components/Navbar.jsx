import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../assets/images/logo.png";
const nav = [
  ["/about", "About us"],
  ["/programs", "Our work"],
  ["/impact", "Impact"],
];
export default function Navbar() {
  const [openAt, setOpenAt] = useState(null);
  const [dropdownAt, setDropdownAt] = useState(null);
  const { pathname } = useLocation();
  const open = openAt === pathname;
  const dropdownOpen = dropdownAt === pathname;
  const dropdownRef = useRef(null);
  const dropdownToggle = useRef(null);
  const closeNavigation = () => {
    setOpenAt(null);
    setDropdownAt(null);
  };

  useEffect(() => {
    function closeOutside(event) {
      if (!dropdownRef.current?.contains(event.target)) {
        setDropdownAt(null);
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header
        className="navbar"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            if (dropdownOpen) {
              setDropdownAt(null);
              dropdownToggle.current?.focus();
            } else if (open) {
              setOpenAt(null);
              document.getElementById("menu-toggle")?.focus();
            }
          }
        }}
      >
        <Link to="/" className="logo" aria-label="Sound of the Future home" onClick={closeNavigation}>
          <img
            src={logo}
            alt=""
            className="navbar-logo"
            width="48"
            height="48"
          />
          <span>
            Sound of
            <br />
            the Future
          </span>
        </Link>
        <nav
          id="main-navigation"
          className={`nav-links ${open ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          {nav.map(([to, label]) => (
            <NavLink key={to} to={to} onClick={closeNavigation}>
              {label}
            </NavLink>
          ))}
          <div className="nav-dropdown" ref={dropdownRef} onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setDropdownAt(null);
          }}>
            <div className="nav-dropdown-heading">
              <NavLink to="/get-involved" onClick={closeNavigation}>Get involved</NavLink>
              <button
                type="button"
                className="nav-dropdown-toggle"
                aria-label="Get involved submenu"
                aria-expanded={dropdownOpen}
                aria-controls="involvement-navigation"
                ref={dropdownToggle}
                onClick={() => setDropdownAt(dropdownOpen ? null : pathname)}
              >
                <span aria-hidden="true" className="nav-chevron" />
              </button>
            </div>
            <div id="involvement-navigation" className="nav-dropdown-panel" hidden={!dropdownOpen}>
              <Link to="/get-involved#volunteer" onClick={closeNavigation}>Volunteer with us</Link>
              <NavLink to="/get-involved/service-hours" onClick={closeNavigation}>Earn service hours online</NavLink>
              <Link to="/get-involved#start-a-branch" onClick={closeNavigation}>Start a branch</Link>
              <Link to="/get-involved#ambassador" onClick={closeNavigation}>Become an ambassador</Link>
            </div>
          </div>
          <NavLink to="/contact" onClick={closeNavigation}>Contact</NavLink>
          <Link className="nav-mobile-volunteer" to="/get-involved#volunteer" onClick={closeNavigation}>Volunteer with us</Link>
        </nav>
        <div className="nav-actions">
          <Link to="/get-involved#volunteer" className="nav-volunteer-button" onClick={closeNavigation}>Volunteer</Link>
          <Link to="/donate" className="donate-button" onClick={closeNavigation}>
            Donate <span aria-hidden="true">↗</span>
          </Link>
          <button
            id="menu-toggle"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="main-navigation"
            onClick={() => {
              setOpenAt(open ? null : pathname);
              setDropdownAt(null);
            }}
          >
            {open ? "Close" : "Menu"}{" "}
            <span aria-hidden="true">{open ? "×" : "☰"}</span>
          </button>
        </div>
      </header>
    </>
  );
}
