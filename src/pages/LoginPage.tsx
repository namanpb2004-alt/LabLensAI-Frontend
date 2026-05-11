import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { AuthHero } from "../components/AuthHero";
import { LandingSections } from "../components/LandingSections";
import { LogoIcon } from "../components/Logo";
import "./AuthPage.css";

const REMEMBER_EMAIL_KEY = "lablens_remember_email";

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [view, setView] = useState<"login" | "reset">("login");
  const [dob, setDob] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(REMEMBER_EMAIL_KEY);
    if (saved) setEmail(saved);
  }, []);

  async function onLoginSubmit(e: FormEvent) {
    e.preventDefault();
    setErr("");
    setMsg("");
    setBusy(true);
    try {
      await login(email, password);
      if (remember) localStorage.setItem(REMEMBER_EMAIL_KEY, email.trim());
      else localStorage.removeItem(REMEMBER_EMAIL_KEY);
      navigate("/", { replace: true });
    } catch (e) {
      setErr(e instanceof Error ? (e as any).detail || e.message : "Login failed");
    } finally {
      setBusy(false);
    }
  }

  async function onResetSubmit(e: FormEvent) {
    e.preventDefault();
    setErr("");
    setMsg("");
    setBusy(true);
    try {
      const { resetPassword } = await import("../lib/api");
      const res = await resetPassword(email, dob, newPassword);
      setMsg(res.message);
      setView("login");
      setPassword("");
      setNewPassword("");
      setDob("");
    } catch (e) {
      setErr(e instanceof Error ? (e as any).detail || e.message : "Failed to reset password");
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
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Home</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </nav>
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="auth-header-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          Sign in
        </a>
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
            <h2 className="auth-form-title">
              {view === "login" ? "Welcome back" : "Reset Password"}
            </h2>
            <p className="auth-form-sub">
              {view === "login"
                ? "Sign in to continue to LabLens AI"
                : "Verify your email and Date of Birth"}
            </p>
            {err ? <div className="error-banner">{err}</div> : null}
            {msg ? <div className="success-banner" style={{ background: "rgba(16, 185, 129, 0.1)", color: "#10b981", padding: "12px", borderRadius: "8px", marginBottom: "16px", fontSize: "0.9em", border: "1px solid rgba(16, 185, 129, 0.2)" }}>{msg}</div> : null}
            
            {view === "login" && (
            <form className="auth-form" onSubmit={onLoginSubmit}>
              <div className="auth-field">
                <label className="label" htmlFor="email">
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
                    id="email"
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
                <label className="label" htmlFor="password">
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
                    id="password"
                    className="auth-input auth-input--has-toggle"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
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
              <div className="auth-row-between">
                <label className="auth-check">
                  <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                  <span>Remember me</span>
                </label>
                <button
                  type="button"
                  className="auth-forgot"
                  onClick={() => {
                    setView("reset");
                    setErr("");
                    setMsg("");
                  }}
                >
                  Forgot password?
                </button>
              </div>
              <button type="submit" className="auth-submit" disabled={busy}>
                {busy ? (
                  <>
                    <span className="spinner" /> Signing in…
                  </>
                ) : (
                  "Sign in"
                )}
              </button>
            </form>
            )}

            {view === "reset" && (
            <form className="auth-form" onSubmit={onResetSubmit}>
              <div className="auth-field">
                <label className="label" htmlFor="reset-email">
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
                    id="reset-email"
                    className="auth-input"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="auth-field">
                <label className="label" htmlFor="reset-dob">
                  Date of Birth
                </label>
                <div className="auth-input-shell">
                  <span className="auth-input-icon" aria-hidden>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  </span>
                  <input
                    id="reset-dob"
                    className="auth-input"
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="auth-field">
                <label className="label" htmlFor="new-password">
                  New Password
                </label>
                <div className="auth-input-shell">
                  <span className="auth-input-icon" aria-hidden>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  </span>
                  <input
                    id="new-password"
                    className="auth-input"
                    type="password"
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                </div>
              </div>
              <button type="submit" className="auth-submit" disabled={busy}>
                {busy ? (
                  <>
                    <span className="spinner" /> Resetting...
                  </>
                ) : (
                  "Reset Password"
                )}
              </button>
              <div style={{ textAlign: "center", marginTop: "1rem" }}>
                <button
                  type="button"
                  className="auth-forgot"
                  onClick={() => { setView("login"); setErr(""); setMsg(""); }}
                >
                  Back to Login
                </button>
              </div>
            </form>
            )}
            
            {view === "login" && (
            <p className="auth-footer-text">
              No account?{" "}
              <Link to="/register" className="auth-footer-link">
                Create one
              </Link>
            </p>
            )}
          </div>
        </div>
      </div>
      <LandingSections />
    </div>
  );
}
