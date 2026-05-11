import { Link } from "react-router-dom";
import { LogoIcon } from "../components/Logo";
import "./LandingPage.css";

export function LandingPage() {
  return (
    <div className="landing-page">
      <header className="landing-header">
        <div className="landing-brand">
          <div className="landing-brand-icon">
            <LogoIcon />
          </div>
          <span className="landing-brand-text">
            LabLens<span>AI</span>
          </span>
        </div>

        <nav className="landing-nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </nav>

        <div className="landing-header-actions">
          <Link to="/login" className="landing-btn-outline">
            Sign in
          </Link>
          <button className="landing-menu-btn" aria-label="Menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </header>

      <main className="landing-main">
        {/* Mobile specific hero */}
        <div className="landing-mobile-hero">
          <div className="landing-mobile-icon-wrap">
             <LogoIcon />
          </div>
          <h1 className="landing-title">
            Welcome to<br />
            LabLens <span>AI</span>
          </h1>
          <p className="landing-subtitle">Your AI companion for smarter lab insights.</p>
        </div>

        <div className="landing-hero-content">
          <div className="landing-badge">
            <span className="landing-badge-icon">✦</span>
            AI-Powered Lab Intelligence
          </div>

          <h1 className="landing-title landing-desktop-title">
            Smarter labs.<br />
            <span>Better insights.</span>
          </h1>

          <p className="landing-subtitle landing-desktop-subtitle">
            Upload blood reports, see out-of-range markers, and chat with context-aware explanations — all in plain English.
          </p>

          <ul className="landing-features">
            <li>
              <div className="landing-feature-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
              </div>
              <div className="landing-feature-text">
                <strong>Upload Reports</strong>
                <span>Securely upload your blood reports in seconds.</span>
              </div>
              <div className="landing-feature-arrow">›</div>
            </li>
            <li>
              <div className="landing-feature-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              </div>
              <div className="landing-feature-text">
                <strong>AI Analysis</strong>
                <span>Detect out-of-range markers and trends instantly.</span>
              </div>
              <div className="landing-feature-arrow">›</div>
            </li>
            <li>
              <div className="landing-feature-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <div className="landing-feature-text">
                <strong>Chat & Understand</strong>
                <span>Ask questions and get clear, context-aware answers.</span>
              </div>
              <div className="landing-feature-arrow">›</div>
            </li>
          </ul>

          <div className="landing-mobile-actions">
            <Link to="/login" className="landing-btn-primary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '8px' }}>
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              Sign in to continue
            </Link>
            <p className="landing-footer-text">
              Don't have an account? <Link to="/register">Create one</Link>
            </p>
          </div>

          <div className="landing-security landing-desktop-security">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <span>Your data is <strong>private, secure</strong>, and never shared.</span>
          </div>
        </div>

        <div className="landing-hero-visual">
          <div className="landing-3d-scene">
            {/* The glowing floating UI */}
            <div className="landing-3d-panel">
              <div className="landing-3d-header">
                <div className="landing-3d-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </svg>
                </div>
                Blood Report Analysis
                <div className="landing-3d-close">✕</div>
              </div>
              <table className="landing-3d-table">
                <thead>
                  <tr>
                    <th>TEST</th>
                    <th>RESULT</th>
                    <th>RANGE</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Hemoglobin</td>
                    <td className="value">13.2 g/dL</td>
                    <td>12.0 - 16.0</td>
                    <td className="status-ok"><span className="dot ok"></span>Normal</td>
                  </tr>
                  <tr>
                    <td>WBC Count</td>
                    <td className="value high">11,200 /μL</td>
                    <td>4,000 - 10,000</td>
                    <td className="status-high"><span className="dot high"></span>High</td>
                  </tr>
                  <tr>
                    <td>Vitamin D</td>
                    <td className="value">18 ng/mL</td>
                    <td>30 - 100</td>
                    <td className="status-low"><span className="dot low"></span>Low</td>
                  </tr>
                  <tr>
                    <td>Ferritin</td>
                    <td className="value">45 ng/mL</td>
                    <td>30 - 400</td>
                    <td className="status-ok"><span className="dot ok"></span>Normal</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            {/* The glowing base / pedestal */}
            <div className="landing-pedestal">
              <div className="landing-pedestal-ring ring-1"></div>
              <div className="landing-pedestal-ring ring-2"></div>
              <div className="landing-pedestal-ring ring-3"></div>
              <div className="landing-pedestal-glow"></div>
            </div>

            {/* Floating orbital icons */}
            <div className="landing-orbital-icon icon-shield">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <div className="landing-orbital-icon icon-chat">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                <line x1="9" y1="10" x2="15" y2="10" />
                <line x1="12" y1="14" x2="12" y2="14" />
              </svg>
            </div>
            <div className="landing-orbital-icon icon-lock">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
