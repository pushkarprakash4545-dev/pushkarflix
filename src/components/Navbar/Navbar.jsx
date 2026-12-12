import { useEffect, useState } from "react";
import { FileDown, Menu, X } from "lucide-react";
import { PERSONAL_INFO } from "../../data/portfolioData";
import "./Navbar.css";

const NAV_ITEMS = [
  { name: "SYSTEMS", id: "projects" },
  { name: "EXPERIENCE", id: "experience" },
  { name: "STACK", id: "skills" },
  { name: "EDUCATION", id: "education" },
  { name: "ABOUT", id: "about" },
  { name: "CONTACT", id: "contact" },
];

function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      let currentSection = "home";
      NAV_ITEMS.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 180) {
          currentSection = id;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const handleNavigation = (id) => {
    setActiveSection(id);
    setMenuOpen(false);

    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <>
      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="navbar-inner">
          <button
            type="button"
            className="brand-mark"
            onClick={() => handleNavigation("home")}
          >
            <span className="brand-monogram">PUSHKAR PRAKASH</span>
            <span className="brand-tag">[02 LIVE SYSTEMS]</span>
            <span className="brand-led" aria-hidden="true" />
          </button>

          <nav className="nav-links" aria-label="Main navigation">
            {NAV_ITEMS.map(({ name, id }) => (
              <button
                key={id}
                type="button"
                className={`nav-link-btn ${activeSection === id ? "active" : ""}`}
                onClick={() => handleNavigation(id)}
              >
                <span>{name}</span>
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <a
              href={PERSONAL_INFO.resumePath}
              download
              className="nav-resume-btn"
            >
              <FileDown size={14} />
              <span>[RESUME]</span>
            </a>

            <button
              className="menu-btn"
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mobile-drawer">
            {NAV_ITEMS.map(({ name, id }) => (
              <button
                key={id}
                type="button"
                className={`mobile-drawer-link ${activeSection === id ? "active" : ""}`}
                onClick={() => handleNavigation(id)}
              >
                {name}
              </button>
            ))}
            <a
              href={PERSONAL_INFO.resumePath}
              download
              className="mobile-drawer-resume"
              onClick={() => setMenuOpen(false)}
            >
              <FileDown size={15} />
              <span>DOWNLOAD RESUME</span>
            </a>
          </div>
        )}
      </header>

      {menuOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}

export default Navbar;
