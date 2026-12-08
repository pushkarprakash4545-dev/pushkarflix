import { GraduationCap, School } from "lucide-react";
import { EDUCATION } from "../../data/portfolioData";
import Reveal from "../common/Reveal";
import Tilt3DCard from "../common/Tilt3DCard";
import "./education.css";

function Education() {
  return (
    <section className="section-shell education-section" id="education">
      <Reveal>
        <div className="section-header">
          <span className="section-index">04 // ACADEMIC FOUNDATION</span>
          <h2>
            Education &amp; <span>Credentials</span>
          </h2>
          <p>
            Academic progression in Computer Science—combining strong theoretical
            fundamentals with hands-on software architecture and security engineering.
          </p>
        </div>
      </Reveal>

      <div className="edu-timeline">
        {EDUCATION.map((item, idx) => {
          const isUniversity = idx < 2;
          const isCurrent = item.status === "Currently Pursuing";

          return (
            <Reveal key={item.degree} delay={idx * 0.08}>
              <div className="edu-timeline-item">
                <div className="edu-node-col" aria-hidden="true">
                  <span className={`edu-diamond-node ${isCurrent ? "is-current" : ""}`} />
                </div>

                <Tilt3DCard as="article" className="education-card" maxTilt={4}>
                  <div className="edu-inner">
                    <div className="edu-top">
                      <div className="edu-title-cluster">
                        <div className="edu-icon">
                          {isUniversity ? <GraduationCap size={20} /> : <School size={19} />}
                        </div>
                        <div>
                          <span className="edu-level">{item.level}</span>
                          <h3>{item.degree}</h3>
                          <h4>{item.institution}</h4>
                        </div>
                      </div>

                      <span className={`edu-status ${isCurrent ? "is-active" : ""}`}>
                        {item.status}
                      </span>
                    </div>

                    <div className="edu-meta">
                      <span>{item.period}</span>
                      <span>·</span>
                      <span>{item.location}</span>
                    </div>

                    <p>{item.summary}</p>
                  </div>
                </Tilt3DCard>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export default Education;
