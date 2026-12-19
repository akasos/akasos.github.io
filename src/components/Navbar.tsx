import { useEffect, useState, type MouseEvent } from "react";
import { scrollToId } from "../utils";

const MOBILE_NAV_MAX = 768;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > MOBILE_NAV_MAX) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    document.body.style.backgroundColor = open ? "rgba(0,0,0,0.4)" : "rgba(0,0,0,0)";
  }, [open]);

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  return (
    <nav className="navigation">
      <h1 className="navigation__logo-text">AKS</h1>
      <a
        href="#"
        className="navigation__toggle-btn"
        onClick={(e) => {
          e.preventDefault();
          setOpen(true);
        }}
      >
        ☰ Menu
      </a>
      <div className="navigation__links-box">
        <a href="#about" onClick={go("about")}>About</a>
        <a href="#portfolio" onClick={go("portfolio")}>Portfolio</a>
        <a href="#contact" onClick={go("contact")}>Contact</a>
      </div>

      <div
        id="mySidenav"
        className="navigation__side-nav-box"
        style={{ width: open ? "250px" : "0px" }}
      >
        <a
          href="#"
          className="navigation__side-nav-btn--close"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
          }}
        >
          &times;
        </a>
        <a href="#about" onClick={go("about")}>About</a>
        <a href="#portfolio" onClick={go("portfolio")}>Projects</a>
        <a href="#contact" onClick={go("contact")}>Contact</a>
      </div>
    </nav>
  );
}
