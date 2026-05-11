import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogoIcon } from "./Logo";
import "./Layout.css";

const nav = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/reports", label: "Reports" },
  { to: "/analysis", label: "Trends & analysis" },
];

export function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  return (
    <div className={"shell" + (menuOpen ? " shell--menu-open" : "")}>
      <header className="shell-header">
        <button
          type="button"
          className="shell-menu-btn"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span className="shell-menu-icon" aria-hidden />
        </button>
        <div className="shell-header-brand">
          <div className="shell-header-mark-wrap" aria-hidden style={{ width: "28px", height: "28px", marginRight: "8px" }}>
            <LogoIcon />
          </div>
          <span>LabLens<span style={{ color: "var(--primary)" }}>AI</span></span>
        </div>
      </header>

      {menuOpen ? (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        />
      ) : null}

      <aside className={"sidebar" + (menuOpen ? " sidebar--open" : "")}>
        <div className="brand">
          <div className="brand-mark-wrap" aria-hidden>
            <LogoIcon />
          </div>
          <div>
            <div className="brand-name">LabLens<span style={{ color: "var(--primary)" }}>AI</span></div>
            <div className="brand-tag">Lab interpreter</div>
          </div>
        </div>
        <nav className="nav" aria-label="Main">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="user-chip">
            <div className="user-avatar">{user?.name?.charAt(0).toUpperCase() || "?"}</div>
            <div className="user-meta">
              <div className="user-name">{user?.name}</div>
              <div className="user-email">{user?.email}</div>
            </div>
          </div>
          <button type="button" className="btn btn-ghost nav-logout" onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </aside>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
