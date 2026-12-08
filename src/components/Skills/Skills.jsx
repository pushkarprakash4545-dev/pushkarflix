import { SKILL_CATEGORIES } from "../../data/portfolioData";
import Reveal from "../common/Reveal";
import Tilt3DCard from "../common/Tilt3DCard";
import "./Skills.css";

function Skills() {
  return (
    <section className="section-shell skills-section" id="skills">
      <Reveal>
        <div className="section-header">
          <span className="section-index">03 // ENGINEERING STACK</span>
          <h2>
            Technologies &amp; <span>Capabilities</span>
          </h2>
          <p>
            Full-stack architecture across React interfaces, Python/FastAPI and
            Express services, real-time WebSockets/WebRTC, and application security.
          </p>
        </div>
      </Reveal>

      <div className="skills-grid">
        {SKILL_CATEGORIES.map((category, idx) => (
          <Reveal key={category.title} delay={idx * 0.08}>
            <Tilt3DCard as="article" className="skill-card" maxTilt={6}>
            <div className="skill-card-inner">
              <div className="skill-card-head">
                <span className="skill-index">{category.index}</span>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>

              <div className="skill-pill-wrap">
                {category.skills.map((skill) => (
                  <span className="skill-pill" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            </Tilt3DCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Skills;
