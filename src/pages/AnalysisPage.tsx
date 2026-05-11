import { useEffect, useState } from "react";
import * as api from "../lib/api";

function Sparkline({
  data,
  normalMin,
  normalMax,
}: {
  data: api.TrendPoint[];
  normalMin: number | null;
  normalMax: number | null;
}) {
  const vals = data.map((d) => d.value).filter((v): v is number => v != null);
  if (vals.length < 2) return <span className="muted">—</span>;
  const minV = Math.min(...vals, normalMin ?? vals[0]);
  const maxV = Math.max(...vals, normalMax ?? vals[0]);
  const pad = (maxV - minV) * 0.08 || 1;
  const lo = minV - pad;
  const hi = maxV + pad;
  const w = 220;
  const h = 56;
  const pts = data
    .map((d, i) => {
      if (d.value == null) return null;
      const x = (i / Math.max(data.length - 1, 1)) * (w - 4) + 2;
      const y = h - 2 - ((d.value - lo) / (hi - lo)) * (h - 4);
      return `${x},${y}`;
    })
    .filter(Boolean)
    .join(" ");
  const refY1 =
    normalMin != null ? h - 2 - ((normalMin - lo) / (hi - lo)) * (h - 4) : null;
  const refY2 =
    normalMax != null ? h - 2 - ((normalMax - lo) / (hi - lo)) * (h - 4) : null;

  return (
    <svg width={w} height={h} style={{ display: "block" }}>
      {refY1 != null && refY2 != null && (
        <rect
          x={0}
          y={Math.min(refY1, refY2)}
          width={w}
          height={Math.abs(refY2 - refY1)}
          fill="rgba(74, 222, 128, 0.12)"
        />
      )}
      <polyline
        fill="none"
        stroke="var(--primary)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pts}
      />
      {data.map((d, i) => {
        if (d.value == null) return null;
        const x = (i / Math.max(data.length - 1, 1)) * (w - 4) + 2;
        const y = h - 2 - ((d.value - lo) / (hi - lo)) * (h - 4);
        const c =
          d.status === "HIGH"
            ? "var(--high)"
            : d.status === "LOW"
              ? "var(--low)"
              : "var(--accent)";
        return <circle key={i} cx={x} cy={y} r={3.5} fill={c} />;
      })}
    </svg>
  );
}

export function AnalysisPage() {
  const [trends, setTrends] = useState<api.TrendSeries[]>([]);
  const [summary, setSummary] = useState<api.Summary | null>(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const [t, s] = await Promise.all([api.getTrends(), api.getSummary()]);
        if (!alive) return;
        setTrends(t);
        setSummary(s);
      } catch {
        if (alive) setErr("Could not load analysis data.");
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
      <h1 className="h1">Trends & analysis</h1>
      <p className="muted" style={{ marginBottom: "1.5rem" }}>
        Markers that appear in more than one report with numeric values. Upload multiple visits to see change over time.
      </p>
      {err ? <div className="error-banner">{err}</div> : null}
      {loading ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div className="skeleton" style={{ height: "100px" }} />
          <div className="skeleton" style={{ height: "200px" }} />
          <div className="skeleton" style={{ height: "200px" }} />
        </div>
      ) : (
        <>
          {summary ? (
            <div className="card animate-slide-up" style={{ marginBottom: "1.5rem" }}>
              <h2 className="h2">Snapshot</h2>
              <p style={{ margin: 0 }} className="muted">
                {summary.total_reports} report(s) · {summary.flagged_tests.length} flagged test names in history
              </p>
            </div>
          ) : null}
          {trends.length === 0 ? (
            <div className="card animate-slide-up">
              <p className="muted" style={{ margin: 0 }}>
                No multi-visit trends yet. After you upload at least two reports that share the same test name, sparklines
                will appear here.
              </p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {trends.map((tr, index) => (
                <div key={tr.test_name} className="card trend-card animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1.5rem" }}>
                    <div style={{ flex: "1 1 200px" }}>
                      <h3 style={{ margin: "0 0 0.5rem", fontSize: "1.15rem", fontWeight: 700 }}>{tr.test_name}</h3>
                      <p className="muted" style={{ margin: 0, fontSize: "0.9rem" }}>
                        Unit: {tr.unit || "—"} · Ref:{" "}
                        {tr.normal_min != null && tr.normal_max != null
                          ? `${tr.normal_min} – ${tr.normal_max}`
                          : "—"}
                      </p>
                    </div>
                    <div style={{ flex: "0 0 auto" }}>
                      <Sparkline data={tr.data} normalMin={tr.normal_min} normalMax={tr.normal_max} />
                    </div>
                  </div>
                  <div style={{ marginTop: "1.5rem", paddingTop: "1rem", borderTop: "1px solid var(--border)" }}>
                    <h4 style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--text-muted)", margin: "0 0 0.75rem" }}>History</h4>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "0.5rem" }}>
                      {tr.data.map((p, i) => (
                        <div key={i} style={{ background: "rgba(255,255,255,0.03)", padding: "0.5rem 0.75rem", borderRadius: "8px", fontSize: "0.85rem" }}>
                          <div style={{ color: "var(--text-muted)", marginBottom: "0.25rem", fontSize: "0.75rem" }}>{p.report_date || new Date(p.upload_date).toLocaleDateString()}</div>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <span style={{ fontWeight: 600 }}>{p.value} {tr.unit || ""}</span>
                            <span style={{ fontSize: "0.75rem", color: p.status === "HIGH" ? "var(--high)" : p.status === "LOW" ? "var(--low)" : "var(--normal)" }}>{p.status || "—"}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
