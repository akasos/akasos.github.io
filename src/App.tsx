import Navbar from "./components/Navbar";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";

export default function App() {
  return (
    <>
      <Navbar />

      <header className="header" id="top">
        <div className="header__text-box">
          <h1 className="heading-primary">
            <span className="heading-primary--main">Austin Stephens</span>
          </h1>
        </div>
      </header>

      <div className="page-content">
        <About />

        <div className="new-theme-wrapper-p">
          <hr className="new-theme-p" />
        </div>

        <Portfolio />
        <Contact />

        <div className="new-theme-wrapper-f">
          <hr className="new-theme-f" />
        </div>

        <footer className="footer-container">
          <a
            className="top-of-page-wrapper"
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <i className="fa fa-arrow-up up-arrow" aria-hidden="true"></i>
            <span className="top-of-page-text">To the top</span>
          </a>
          <p className="social-title">Give me a follow</p>
          <div className="social-icons-container">
            <a className="social-icons" href="https://github.com/akasos" target="_blank" rel="noreferrer">
              <i className="fa fa-github"></i>
            </a>
            <a
              className="social-icons"
              href="https://www.linkedin.com/in/austin-stephens-09143a159/"
              target="_blank"
              rel="noreferrer"
            >
              <i className="fa fa-linkedin"></i>
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}
