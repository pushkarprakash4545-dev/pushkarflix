import { Lock, PhoneCall, Send, ShieldCheck, Video } from "lucide-react";
import "./SystemPreview.css";

function SystemPreview({ type, compact = false }) {
  if (type === "chatsphere") {
    return (
      <div className={`sys-preview sys-preview-chat ${compact ? "is-compact" : ""}`}>
        <div className="sys-chrome">
          <div className="sys-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="sys-url">chatsphere-nzol.onrender.com</span>
          <span className="sys-live-pill">LIVE</span>
        </div>

        <div className="chat-ui-shell">
          <aside className="chat-ui-sidebar">
            <div className="chat-brand-row">
              <span className="chat-cs-mark">CS</span>
              <span>ChatSphere</span>
            </div>
            <div className="chat-thread is-active">
              <span className="thread-avatar" />
              <div className="thread-lines">
                <span className="line-short" />
                <span className="line-tiny" />
              </div>
            </div>
            <div className="chat-thread">
              <span className="thread-avatar" />
              <div className="thread-lines">
                <span className="line-mid" />
                <span className="line-tiny" />
              </div>
            </div>
            <div className="chat-thread">
              <span className="thread-avatar" />
              <div className="thread-lines">
                <span className="line-short" />
                <span className="line-tiny" />
              </div>
            </div>
          </aside>

          <div className="chat-ui-stage">
            <div className="chat-stage-top">
              <span className="chat-peer-status">
                <i className="online-dot" /> WebRTC Encrypted Call
              </span>
              <div className="chat-stage-actions">
                <PhoneCall size={12} />
                <Video size={12} />
              </div>
            </div>

            <div className="chat-messages">
              <div className="chat-bubble incoming">
                Socket.IO room connected via JWT + OTP
              </div>
              <div className="chat-bubble outgoing">
                Joining WebRTC group call now
              </div>
            </div>

            <div className="chat-input-bar">
              <span>Message...</span>
              <Send size={11} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`sys-preview sys-preview-phish ${compact ? "is-compact" : ""}`}>
      <div className="sys-chrome">
        <div className="sys-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="sys-url">phishguard-gws4.onrender.com</span>
        <span className="sys-live-pill">ACTIVE</span>
      </div>

      <div className="phish-ui-shell">
        <div className="phish-topbar">
          <span className="phish-title">
            <ShieldCheck size={13} /> URL Threat Inspection
          </span>
          <span className="phish-badge">FastAPI Engine</span>
        </div>

        <div className="phish-scan-input">
          <Lock size={11} />
          <span>https://verify-account-login.example</span>
          <span className="phish-scan-btn">Analyzed</span>
        </div>

        <div className="phish-metrics-row">
          <div className="phish-metric-box">
            <small>RISK TELEMETRY</small>
            <div className="phish-bars">
              <span style={{ height: "42%" }} />
              <span style={{ height: "68%" }} />
              <span style={{ height: "54%" }} />
              <span style={{ height: "86%" }} />
              <span style={{ height: "62%" }} />
            </div>
          </div>

          <div className="phish-verdict-box">
            <small>HEURISTIC CHECK</small>
            <strong>Threat Signals</strong>
            <div className="phish-progress-track">
              <div className="phish-progress-fill" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SystemPreview;
