import { AuthFeaturesList } from "./AuthHero";
import "./LandingSections.css";

export function LandingSections() {
  return (
    <div className="landing-sections">
      {/* Features Section */}
      <section id="features" className="ls-section">
        <div className="ls-container">
          <div className="ls-header">
            <h2>Why LabLens AI?</h2>
            <p>We transform confusing medical jargon into clear, actionable insights so you can take control of your health.</p>
          </div>
          {/* Re-use the existing AuthFeaturesList, but we will style it differently inside .landing-sections if needed */}
          <div className="ls-features-wrapper">
             <AuthFeaturesList />
          </div>
        </div>
      </section>

      {/* How it works Section */}
      <section id="how-it-works" className="ls-section ls-alt">
        <div className="ls-container">
          <div className="ls-header">
            <h2>How it works</h2>
            <p>From PDF to plain English in three simple steps.</p>
          </div>
          <div className="ls-grid-3">
            <div className="ls-card">
              <div className="ls-step">1</div>
              <h3>Upload your lab report</h3>
              <p>Securely upload your blood test or lab results in PDF or image format. We encrypt your data immediately.</p>
            </div>
            <div className="ls-card">
              <div className="ls-step">2</div>
              <h3>AI parses the data</h3>
              <p>Our intelligent system extracts every biomarker, compares it against standard reference ranges, and highlights abnormalities.</p>
            </div>
            <div className="ls-card">
              <div className="ls-step">3</div>
              <h3>Chat with your results</h3>
              <p>Get a comprehensive summary and ask specific questions like "Why is my Ferritin low?" to get context-aware answers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="ls-section">
        <div className="ls-container ls-split">
          <div className="ls-text">
            <h2>About LabLens AI</h2>
            <p>
              Navigating healthcare shouldn't require a medical degree. We built LabLens AI because we believe everyone deserves to understand their own body. 
            </p>
            <p>
              Often, doctors don't have the time to sit down and explain every single line item on a comprehensive blood panel. LabLens acts as your personal health interpreter, bringing clarity to your clinical data without the wait.
            </p>
          </div>
          <div className="ls-image-placeholder">
            <div className="ls-glow-orb"></div>
            <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1" opacity="0.8">
               <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
               <path d="M12 8v4" />
               <path d="M12 16h.01" />
            </svg>
          </div>
        </div>
      </section>

      <footer className="ls-footer">
        <div className="ls-container">
          <p>© 2026 LabLens AI. All rights reserved. Not a substitute for professional medical advice.</p>
        </div>
      </footer>
    </div>
  );
}
