import { useState } from "react";
import {
  Check,
  Copy,
  FileDown,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import GithubIcon from "../common/GithubIcon";
import { PERSONAL_INFO } from "../../data/portfolioData";
import Reveal from "../common/Reveal";
import Tilt3DCard from "../common/Tilt3DCard";
import "./Contact.css";

function Contact() {
  const [copiedKey, setCopiedKey] = useState("");
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [messageText, setMessageText] = useState("");

  const copyValue = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(""), 1800);
    } catch {
      setCopiedKey("");
    }
  };

  const handleComposeMail = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${messageText}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section-shell contact-section" id="contact">
      <Reveal>
        <div className="section-header">
          <span className="section-index">06 // DIRECT CHANNELS</span>
          <h2>
            Let&apos;s <span>Connect</span>
          </h2>
          <p>
            Open to full-time Software Engineer, Full-Stack React/Python, and
            Application Security opportunities—or discussing real-time architecture.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="contact-layout">
        <div className="contact-cards-col">
          <div className="contact-info-grid">
            <div className="contact-tile">
              <div className="tile-head">
                <Mail size={18} />
                <span>Direct Email</span>
                <button
                  type="button"
                  className="copy-pill"
                  onClick={() => copyValue("email", PERSONAL_INFO.email)}
                  aria-label="Copy email address"
                >
                  {copiedKey === "email" ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedKey === "email" ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="tile-value">
                {PERSONAL_INFO.email}
              </a>
            </div>

            <div className="contact-tile">
              <div className="tile-head">
                <Phone size={18} />
                <span>Phone / WhatsApp</span>
                <button
                  type="button"
                  className="copy-pill"
                  onClick={() => copyValue("phone", PERSONAL_INFO.phone)}
                  aria-label="Copy phone number"
                >
                  {copiedKey === "phone" ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedKey === "phone" ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <a href={PERSONAL_INFO.phoneHref} className="tile-value">
                {PERSONAL_INFO.phone}
              </a>
            </div>

            <div className="contact-tile">
              <div className="tile-head">
                <MapPin size={18} />
                <span>Location</span>
              </div>
              <p className="tile-value">{PERSONAL_INFO.location}</p>
            </div>

            <div className="contact-tile">
              <div className="tile-head">
                <ShieldCheck size={18} />
                <span>Availability</span>
              </div>
              <p className="tile-value">{PERSONAL_INFO.availability}</p>
            </div>
          </div>

          <div className="contact-links-bar">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="channel-btn"
            >
              <GithubIcon size={16} />
              <span>GitHub Profile</span>
            </a>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="channel-btn"
            >
              <Mail size={16} />
              <span>Email Directly</span>
            </a>

            <a
              href={PERSONAL_INFO.resumePath}
              download
              className="channel-btn is-gold"
            >
              <FileDown size={16} />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        <Tilt3DCard className="contact-form-card" maxTilt={5}>
          <form className="contact-form" onSubmit={handleComposeMail}>
            <div className="form-head">
              <span>QUICK DISPATCH</span>
              <h3>Send a Direct Note</h3>
            </div>

            <label className="field-group">
              <span>Your Name</span>
              <input
                type="text"
                placeholder="Recruiter / Founder / Engineer"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                required
              />
            </label>

            <label className="field-group">
              <span>Your Email</span>
              <input
                type="email"
                placeholder="name@company.com"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                required
              />
            </label>

            <label className="field-group">
              <span>Message</span>
              <textarea
                rows={4}
                placeholder="Share a role, project scope, or interview slot..."
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                required
              />
            </label>

            <button type="submit" className="dispatch-btn">
              <span>Compose in Mail Client</span>
              <Send size={15} />
            </button>
          </form>
        </Tilt3DCard>
        </div>
      </Reveal>
    </section>
  );
}

export default Contact;
