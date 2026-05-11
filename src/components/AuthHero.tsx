/**
 * Marketing / feature panel for login & register — matches LabLensAI brand layout.
 */
export function AuthFeaturesList() {
  return (
    <ul className="auth-features">
      <li>
        <span className="auth-feature-icon" aria-hidden>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
          </svg>
        </span>
        <div>
          <strong>Upload Reports</strong>
          <span>Securely upload your blood reports in seconds.</span>
        </div>
      </li>
      <li>
        <span className="auth-feature-icon" aria-hidden>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
        </span>
        <div>
          <strong>AI Analysis</strong>
          <span>Detect out-of-range markers and trends instantly.</span>
        </div>
      </li>
      <li>
        <span className="auth-feature-icon" aria-hidden>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </span>
        <div>
          <strong>Chat &amp; Understand</strong>
          <span>Ask questions and get clear, context-aware answers.</span>
        </div>
      </li>
    </ul>
  );
}

export function AuthHero() {
  return (
    <div className="auth-hero">
      <div className="auth-hero-inner">
        <div className="auth-badge">
          <span className="auth-badge-icon" aria-hidden>✦</span>
          AI-POWERED LAB INTELLIGENCE
        </div>

        <h1 className="auth-hero-title">
          Smarter labs. <br/>
          <span className="auth-hero-accent">Better insights.</span>
        </h1>

        <p className="auth-hero-text">
          Upload blood reports, see out-of-range markers, and chat with context-aware explanations — all in plain English.
        </p>

        <AuthFeaturesList />

        <p className="auth-security">
          <span className="auth-security-icon" aria-hidden>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </span>
          Your data is private, secure, and never shared.
        </p>
      </div>
    </div>
  );
}
