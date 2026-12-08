import { useState } from "react";
import "./index.css";

import Navbar from "./components/Navbar/Navbar";
import DiamondCursor from "./components/common/DiamondCursor";
import ScrollBeam from "./components/common/ScrollBeam";
import SpaceChromeBg from "./components/universe/SpaceChromeBg";
import Hero from "./components/Hero/Hero";
import Projects from "./components/Projects/Projects";
import ProjectModal from "./components/Projects/ProjectModal";
import Experience from "./components/Experience/Experience";
import Skills from "./components/Skills/Skills";
import Education from "./components/education/education";
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <DiamondCursor />
      <ScrollBeam />

      <div className="obsidian-stage" aria-hidden="true" />
      <SpaceChromeBg />
      <div className="obsidian-grid" aria-hidden="true" />

      <div className="site-content">
        <Navbar />
        <Hero onSelectProject={setSelectedProject} />
        <div className="diamond-divider" aria-hidden="true" />
        <Projects onSelectProject={setSelectedProject} />
        <div className="diamond-divider" aria-hidden="true" />
        <Experience />
        <div className="diamond-divider" aria-hidden="true" />
        <Skills />
        <div className="diamond-divider" aria-hidden="true" />
        <Education />
        <div className="diamond-divider" aria-hidden="true" />
        <About />
        <div className="diamond-divider" aria-hidden="true" />
        <Contact />
        <Footer />
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}

export default App;
