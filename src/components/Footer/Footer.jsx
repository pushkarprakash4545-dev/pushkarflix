import { PERSONAL_INFO } from "../../data/portfolioData";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer-obsidian">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3>
            PP <span>//</span> {PERSONAL_INFO.name.toUpperCase()}
          </h3>
          <p>{PERSONAL_INFO.role}</p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#home">Home</a>
          <a href="#projects">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Stack</a>
          <a href="#education">Education</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="footer-meta">
          <span>02 LIVE SYSTEMS ON RENDER</span>
          <span>© 2026 Pushkar Prakash</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
