import profile from "../../assets/profile.jpeg";
import { PERSONAL_INFO } from "../../data/portfolioData";
import Reveal from "../common/Reveal";
import Tilt3DCard from "../common/Tilt3DCard";
import "./About.css";

function About() {
  const factCards = [
    {
      label: "Current Degree",
      value: "MCA @ Chandigarh University (2025–2027)",
    },
    {
      label: "Industry Experience",
      value: "6 Months @ Concentrix (99% SLA Accuracy)",
    },
    {
      label: "Primary Focus",
      value: "Full-Stack React, Python & App Security",
    },
    {
      label: "Languages",
      value: PERSONAL_INFO.languages.join(" & "),
    },
  ];

  return (
    <section className="section-shell about-section" id="about">
      <Reveal>
        <div className="about-layout">
        <div className="about-profile-col">
          <Tilt3DCard className="about-portrait-card" maxTilt={7}>
            <div className="portrait-inner">
              <div className="portrait-frame">
                <img src={profile} alt={PERSONAL_INFO.name} />
              </div>

              <h3>{PERSONAL_INFO.name}</h3>
              <p className="portrait-role">{PERSONAL_INFO.role}</p>

              <div className="portrait-status">
                <span className="status-led" />
                <span>Available for Opportunities</span>
              </div>
            </div>
          </Tilt3DCard>
        </div>

        <div className="about-copy-col">
          <div className="section-header about-header-reset">
            <span className="section-index">05 // ENGINEER PROFILE</span>
            <h2>
              Building Reliable Systems with <span>Security Rigor</span>
            </h2>
          </div>

          <p className="about-para">
            I&apos;m a Computer Science graduate (B.Sc. CS, Motherhood University)
            currently pursuing my Master of Computer Applications (MCA) at
            Chandigarh University. My engineering work spans real-time web
            platforms with React, Express, Socket.IO, and WebRTC alongside
            automated cybersecurity defense tools in Python and FastAPI.
          </p>

          <p className="about-para">
            Beyond code, my six-month tenure at Concentrix Chandigarh verifying
            360 regulatory compliance dossiers daily for Uber across Spain and
            Portugal sharpened my ability to operate under strict accuracy SLAs
            and spot subtle fraud patterns—mindset I carry into every product I
            engineer.
          </p>

          <div className="about-facts-grid">
            {factCards.map((fact) => (
              <div className="about-fact-card" key={fact.label}>
                <span>{fact.label}</span>
                <strong>{fact.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
      </Reveal>
    </section>
  );
}

export default About;
