import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ExternalLink, X } from "lucide-react";
import GithubIcon from "../common/GithubIcon";
import SystemPreview from "../common/SystemPreview";
import "./ProjectModal.css";

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            className="modal-card"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-top">
              <div>
                <span className="modal-index">
                  {project.index} // SYSTEM INSIDERS &amp; ARCHITECTURE
                </span>
                <h3 id="project-modal-title">{project.title}</h3>
                <p className="modal-subtitle">{project.subtitle}</p>
              </div>

              <button
                type="button"
                className="modal-close"
                aria-label="Close case study"
                onClick={onClose}
              >
                <X size={20} />
              </button>
            </div>

            <div className="modal-preview-wrap">
              <SystemPreview type={project.previewType} />
            </div>

            <p className="modal-summary">{project.summary}</p>

            {project.featureModules && (
              <div>
                <h4 className="modal-section-title">Feature Modules Breakdown</h4>
                <div className="modal-feature-modules">
                  {project.featureModules.map((mod) => (
                    <div className="modal-module-card" key={mod.title}>
                      <strong>{mod.title}</strong>
                      <p>{mod.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="modal-highlights">
              <h4 className="modal-section-title">Engineering &amp; Runtime Insiders</h4>
              <ul>
                {project.architectureHighlights.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="modal-stack">
              {project.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="modal-footer-actions">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="modal-btn-primary"
              >
                <span>Open Live Deployment</span>
                <ExternalLink size={15} />
              </a>

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="modal-btn-secondary"
                >
                  <GithubIcon size={15} />
                  <span>Inspect Repository</span>
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ProjectModal;
