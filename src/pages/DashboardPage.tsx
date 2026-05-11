import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import * as api from "../lib/api";

export function DashboardPage() {
  const [summary, setSummary] = useState<api.Summary | null>(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const s = await api.getSummary();
        if (alive) setSummary(s);
      } catch {
        if (alive) setErr("Could not load dashboard summary.");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="animate-fade-in">
      <h1 className="h1">Dashboard</h1>
      <p className="muted" style={{ marginBottom: "1.75rem" }}>
        Overview of your uploaded reports and flagged markers.
      </p>
      {err ? <div className="error-banner">{err}</div> : null}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: "1.25rem",
          marginBottom: "2.5rem",
        }}
      >
        {loading ? (
          <>
            <div className="skeleton" style={{ height: "110px" }} />
            <div className="skeleton" style={{ height: "110px" }} />
            <div className="skeleton" style={{ height: "110px" }} />
            <div className="skeleton" style={{ height: "110px" }} />
          </>
        ) : (
          <>
            <div className="card stat-card" style={{ animationDelay: "0ms" }}>
              <div className="stat-label">Reports</div>
              <div className="stat-value">{summary?.total_reports ?? "0"}</div>
            </div>
            <div className="card stat-card stat-high" style={{ animationDelay: "100ms" }}>
              <div className="stat-label">High</div>
              <div className="stat-value">{summary?.high_count ?? "0"}</div>
            </div>
            <div className="card stat-card stat-low" style={{ animationDelay: "200ms" }}>
              <div className="stat-label">Low</div>
              <div className="stat-value">{summary?.low_count ?? "0"}</div>
            </div>
            <div className="card stat-card stat-ok" style={{ animationDelay: "300ms" }}>
              <div className="stat-label">Normal</div>
              <div className="stat-value">{summary?.normal_count ?? "0"}</div>
            </div>
          </>
        )}
      </div>
      <div className="card animate-slide-up" style={{ marginBottom: "2rem", animationDelay: "400ms" }}>
        <h2 className="h2">Quick actions</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
          <Link to="/reports" className="btn btn-primary" style={{ textDecoration: "none" }}>
            Upload a report
          </Link>
          <Link to="/analysis" className="btn btn-ghost" style={{ textDecoration: "none" }}>
            View trends
          </Link>
          {summary?.latest_report_id ? (
            <Link
              to={`/reports/${summary.latest_report_id}`}
              className="btn btn-ghost"
              style={{ textDecoration: "none" }}
            >
              Latest report
            </Link>
          ) : null}
        </div>
      </div>
      {loading ? (
        <div className="skeleton" style={{ height: "150px" }} />
      ) : summary && summary.flagged_tests.length > 0 ? (
        <div className="card animate-slide-up" style={{ animationDelay: "500ms" }}>
          <h2 className="h2">Tests to watch</h2>
          <p className="muted" style={{ marginBottom: "1rem" }}>
            Markers that were high or low across your history (subset).
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {summary.flagged_tests.map((t) => (
              <span key={t} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", padding: "0.4rem 0.8rem", borderRadius: "100px", fontSize: "0.85rem", color: "var(--text)" }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      ) : null}
      <style>{`
        .stat-card { padding: 1.5rem; display: flex; flex-direction: column; justify-content: space-between; animation: slideUp 0.5s ease-out backwards; }
        .stat-label { font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-muted); font-weight: 700; margin-bottom: 0.75rem; }
        .stat-value { font-size: 2.5rem; font-weight: 800; letter-spacing: -0.03em; color: #fff; }
        .stat-high { border-left: 4px solid rgba(255, 51, 102, 0.6); }
        .stat-low { border-left: 4px solid rgba(51, 204, 255, 0.6); }
        .stat-ok { border-left: 4px solid rgba(0, 204, 102, 0.6); }
      `}</style>
    </div>
  );
}
