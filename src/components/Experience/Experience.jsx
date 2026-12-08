import { Briefcase, CheckCircle2, MapPin } from "lucide-react";
import { EXPERIENCE } from "../../data/portfolioData";
import Reveal from "../common/Reveal";
import Tilt3DCard from "../common/Tilt3DCard";
import "./Experience.css";

function Experience() {
  return (
    <section className="section-shell experience-section" id="experience">
      <Reveal>
        <div className="section-header">
          <span className="section-index">02 // WORK EXPERIENCE</span>
          <h2>
            Operational Precision &amp; <span>Compliance</span>
          </h2>
          <p>
            Proven track record in high-volume production verification workflows,
            bringing speed, audit rigor, and 99% accuracy discipline into software
            and security engineering.
          </p>
        </div>
      </Reveal>

      <div className="experience-list">
        {EXPERIENCE.map((item) => (
          <Reveal key={`${item.company}-${item.period}`} delay={0.08}>
            <Tilt3DCard as="article" className="experience-card" maxTilt={5}>
            <div className="exp-inner">
              <div className="exp-header">
                <div className="exp-title-group">
                  <div className="exp-icon-box">
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <span className="exp-scope">{item.clientScope}</span>
                    <h3>{item.role}</h3>
                    <div className="exp-company-row">
                      <strong>{item.company}</strong>
                      <span className="exp-sep">·</span>
                      <span className="exp-loc">
                        <MapPin size={13} />
                        {item.location}
                      </span>
                    </div>
                  </div>
                </div>

                <span className="exp-period">{item.period}</span>
              </div>

              <div className="exp-metrics-strip">
                {item.metrics.map((metric) => (
                  <span className="exp-metric-badge" key={metric}>
                    {metric}
                  </span>
                ))}
              </div>

              <ul className="exp-highlights">
                {item.highlights.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={16} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            </Tilt3DCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Experience;
