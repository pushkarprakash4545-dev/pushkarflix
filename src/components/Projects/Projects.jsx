import { ArrowUpRight, CheckCircle2, ExternalLink, Layers } from "lucide-react";
import { FEATURED_SYSTEMS } from "../../data/portfolioData";
import GithubIcon from "../common/GithubIcon";
import Reveal from "../common/Reveal";
import Tilt3DCard from "../common/Tilt3DCard";
import SystemPreview from "../common/SystemPreview";
import "./Projects.css";

function Projects({ onSelectProject }) {
  return (
    <section className="section-shell projects-section" id="projects">
      <Reveal>
        <div className="section-header">
          <span className="section-index">01 // SELECTED WORKS</span>
          <h2>
            Engineered &amp; <span>Deployed Systems</span>
          </h2>
          <p>
            Two production full-stack and security applications built from scratch,
            containerized, and deployed live—explore the insider capabilities built
            into each platform below.
          </p>
        </div>
      </Reveal>

      <div className="systems-grid">
        {FEATURED_SYSTEMS.map((project, idx) => (
          <Reveal key={project.id} delay={idx * 0.1}>
            <Tilt3DCard as="article" className="system-card" maxTilt={6}>
            <div className="system-card-body">
              <div className="system-meta-row">
                <span className="system-index-code">{project.index}</span>
                <span className="system-status-pill">{project.status}</span>
              </div>

              <div className="system-preview-frame">
                <SystemPreview type={project.previewType} />
              </div>

              <div className="system-copy">
                <h3>{project.title}</h3>
                <h4>{project.subtitle}</h4>
                <p>{project.summary}</p>
              </div>

              <div className="system-insider-box">
                <span className="insider-label">Key Features &amp; Insiders</span>
                <div className="insider-feature-grid">
                  {project.insiderFeatures.map((feature) => (
                    <div className="insider-feature-item" key={feature}>
                      <CheckCircle2 size={14} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="system-stack-pills">
                {project.stack.map((tech) => (
                  <span className="stack-pill" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>

              <div className="system-actions">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="sys-btn-primary"
                >
                  <span>Live App</span>
                  <ExternalLink size={15} />
                </a>

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="sys-btn-secondary"
                  >
                    <GithubIcon size={15} />
                    <span>GitHub</span>
                  </a>
                )}

                <button
                  type="button"
                  className="sys-btn-ghost"
                  onClick={() => onSelectProject(project)}
                >
                  <Layers size={15} />
                  <span>Full Deep-Dive</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
            </Tilt3DCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Projects;
