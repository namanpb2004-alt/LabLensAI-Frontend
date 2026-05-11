import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { AuthHero } from "../components/AuthHero";
import { LandingSections } from "../components/LandingSections";
import { LogoIcon } from "../components/Logo";
import "./AuthPage.css";

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [gender, setGender] = useState("");
  const [dob, setDob] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      await register({
        name,
        email,
        password,
        gender: gender || undefined,
        date_of_birth: dob || undefined,
      });
      navigate("/", { replace: true });
    } catch (e) {
      setErr(e instanceof Error ? (e as any).detail || e.message : "Registration failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-page">
      <header className="auth-header">
        <div className="auth-brand">
          <div className="auth-brand-icon-wrap" style={{ width: '28px', height: '28px' }} aria-hidden>
            <LogoIcon />
          </div>
          <span style={{ fontSize: "1.4em" }}>LabLens<span style={{ color: "var(--primary)" }}>AI</span></span>
        </div>
        <nav className="auth-nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </nav>
        <Link to="/login" className="auth-header-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          Sign in
        </Link>
      </header>

      <div className="auth-panel">
        <AuthHero />
        <div className="auth-form-wrap">
          <div className="auth-tube-bg">
            <svg viewBox="0 0 200 200" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="100" cy="100" r="80" stroke="rgba(0, 229, 255, 0.1)" strokeWidth="1" />
              <circle cx="100" cy="100" r="60" stroke="rgba(0, 229, 255, 0.2)" strokeWidth="2" strokeDasharray="4 4" />
              <path d="M 85 50 L 85 130 A 15 15 0 0 0 115 130 L 115 50" stroke="rgba(255,255,255,0.6)" strokeWidth="6" strokeLinecap="round" />
              <path d="M 75 50 L 125 50" stroke="rgba(255,255,255,0.6)" strokeWidth="6" strokeLinecap="round" />
              <path d="M 88 100 L 88 130 A 12 12 0 0 0 112 130 L 112 100 Z" fill="url(#cyanGlow)" />
              <circle cx="125" cy="40" r="10" fill="url(#cyanGlow)" />
              <circle cx="140" cy="60" r="6" fill="url(#cyanGlow)" />
              <circle cx="115" cy="30" r="4" fill="url(#cyanGlow)" />
              <defs>
                <radialGradient id="cyanGlow" cx="0.5" cy="0.5" r="0.5">
                  <stop offset="0%" stopColor="#00e5ff" />
                  <stop offset="100%" stopColor="rgba(0, 229, 255, 0.2)" />
                </radialGradient>
              </defs>
            </svg>
          </div>
          <div className="auth-card">
            <h2 className="auth-form-title">Create account</h2>
            <p className="auth-form-sub">Join LabLens AI in under a minute</p>
            {err ? <div className="error-banner">{err}</div> : null}
            <form className="auth-form" onSubmit={onSubmit}>
              <div className="auth-field">
                <label className="label" htmlFor="name">
                  Full name
                </label>
                <div className="auth-input-shell">
                  <span className="auth-input-icon" aria-hidden>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </span>
                  <input
                    id="name"
                    className="auth-input"
                    autoComplete="name"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    minLength={2}
                  />
                </div>
              </div>
              <div className="auth-field">
                <label className="label" htmlFor="reg-email">
                  Email
                </label>
                <div className="auth-input-shell">
                  <span className="auth-input-icon" aria-hidden>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </span>
                  <input
                    id="reg-email"
                    className="auth-input"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="auth-field">
                <label className="label" htmlFor="reg-password">
                  Password
                </label>
                <div className="auth-input-shell">
                  <span className="auth-input-icon" aria-hidden>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  </span>
                  <input
                    id="reg-password"
                    className="auth-input auth-input--has-toggle"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Choose a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                  <button
                    type="button"
                    className="auth-toggle-password"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
              <div className="auth-register-grid">
                <div className="auth-field auth-field--flush">
                  <label className="label" htmlFor="gender">
                    Gender <span className="auth-optional">optional</span>
                  </label>
                  <select id="gender" className="auth-input auth-select" value={gender} onChange={(e) => setGender(e.target.value)}>
                    <option value="">—</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="auth-field auth-field--flush">
                  <label className="label" htmlFor="dob">
                    Date of birth
                  </label>
                  <input id="dob" className="auth-input auth-input--solo" type="date" value={dob} onChange={(e) => setDob(e.target.value)} />
                </div>
              </div>
              <button type="submit" className="auth-submit" disabled={busy}>
                {busy ? (
                  <>
                    <span className="spinner" /> Creating…
                  </>
                ) : (
                  "Create account"
                )}
              </button>
            </form>
            <p className="auth-footer-text">
              Already have an account?{" "}
              <Link to="/login" className="auth-footer-link">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
      <LandingSections />
    </div>
  );
}
