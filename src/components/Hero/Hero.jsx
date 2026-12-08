import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, ExternalLink } from "lucide-react";
import {
  FEATURED_SYSTEMS,
  HERO_METRICS,
  PERSONAL_INFO,
} from "../../data/portfolioData";
import Tilt3DCard from "../common/Tilt3DCard";
import SystemPreview from "../common/SystemPreview";
import "./Hero.css";

function Hero({ onSelectProject }) {
  return (
    <section className="hero-swiss" id="home">
      {/* Swiss Technical Space Grid Coordinates */}
      <div className="swiss-top-coords">
        <span>ORBIT // 29°51&apos;N 77°53&apos;E</span>
        <span>SECTOR: 01-SYS</span>
      </div>

      <div className="hero-swiss-stage">
        {/* LEFT: Swiss Grotesk Uppercase Headline + Spec Block */}
        <motion.div
          className="hero-swiss-left"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h1 className="hero-swiss-title">
            PUSHKAR
            <span>PRAKASH</span>
          </h1>

          <div className="swiss-spec-badge">REACT / FASTAPI / SECURITY</div>

          <div className="swiss-meta-lines">
            <span>ENGINEERING PORTFOLIO • V2.4</span>
            <span>STATUS: DEPLOYED · CONCENTRIX EX-EXECUTIVE</span>
          </div>

          <div className="hero-swiss-actions">
            <a href="#projects" className="btn-chrome-primary">
              <span>EXPLORE SYSTEMS</span>
              <ArrowUpRight size={16} />
            </a>

            <a
              href={PERSONAL_INFO.resumePath}
              download
              className="btn-chrome-secondary"
            >
              <Download size={15} />
              <span>RESUME.PDF</span>
            </a>
          </div>

          <div className="swiss-metrics-row">
            {HERO_METRICS.map((metric) => (
              <div className="swiss-metric-cell" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CENTER: Open Orbital Window so the Solar System Sun & Planets gleam cleanly */}
        <div className="hero-solar-aperture" aria-hidden="true" />

        {/* RIGHT: Tilted Machined-Aluminum Hardware Frames */}
        <motion.div
          className="hero-swiss-tablets"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.14 }}
        >
          {FEATURED_SYSTEMS.map((project, index) => (
            <div
              key={project.id}
              className={`aluminum-unit ${index === 0 ? "tilt-left" : "tilt-right"}`}
            >
              <Tilt3DCard className="aluminum-bezel-card" maxTilt={8}>
                <div className="aluminum-bezel-shell">
                  <div className="aluminum-top-plate">
                    <span className="aluminum-title">{project.title}</span>
                    <span className="aluminum-serial">
                      {index === 0 ? "SYS-01 // CHAT" : "SYS-02 // SEC"}
                    </span>
                  </div>

                  <div className="aluminum-screen-inset">
                    <SystemPreview type={project.previewType} compact />
                  </div>

                  <div className="aluminum-bottom-bar">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="alu-action-link"
                    >
                      <span>LIVE URL</span>
                      <ExternalLink size={11} />
                    </a>
                    <button
                      type="button"
                      className="alu-action-btn"
                      onClick={() => onSelectProject(project)}
                    >
                      INSPECT ↗
                    </button>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Swiss Grid Coordinates */}
      <div className="swiss-bottom-bar">
        <span>GRID: 01-SYS</span>
        <a href="#projects" className="swiss-scroll-cue">
          <span>[INDEX // SYSTEMS]</span>
          <ArrowDown size={13} />
        </a>
      </div>
    </section>
  );
}

export default Hero;
