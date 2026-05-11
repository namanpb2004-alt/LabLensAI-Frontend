import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import * as api from "../lib/api";


export function ReportsPage() {
  const [reports, setReports] = useState<api.Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState("");
  const [drag, setDrag] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setErr("");
    try {
      const r = await api.listReports();
      setReports(r.reports);
    } catch {
      setErr("Failed to load reports.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function onFile(file: File) {
    setErr("");
    setUploading(true);
    try {
      await api.uploadReport(file);
      await load();
    } catch (e) {
      setErr(e instanceof Error ? (e as any).detail || e.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="animate-fade-in">
      <h1 className="h1">Reports</h1>
      <p className="muted" style={{ marginBottom: "1.5rem" }}>
        Upload PDF or images of lab results. We parse values, flag out-of-range results, and enable chat on each report.
      </p>
      {err ? <div className="error-banner">{err}</div> : null}
      <div
        className={"card drop-zone " + (drag ? "drop-active" : "")}
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          const f = e.dataTransfer.files[0];
          if (f) void onFile(f);
        }}
        style={{ marginBottom: "1.5rem", textAlign: "center", padding: "2rem" }}
      >
        <p style={{ margin: "0 0 0.75rem", fontWeight: 600 }}>Drop a file here or choose</p>
        <p className="muted" style={{ margin: "0 0 1rem", fontSize: "0.85rem" }}>
          PDF, PNG, JPG supported
        </p>
        <label className="btn btn-primary" style={{ cursor: uploading ? "wait" : "pointer" }}>
          {uploading ? <><span className="spinner"></span> Processing…</> : "Browse files"}
          <input
            type="file"
            accept=".pdf,.png,.jpg,.jpeg"
            style={{ display: "none" }}
            disabled={uploading}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void onFile(f);
              e.target.value = "";
            }}
          />
        </label>
      </div>
      <style>{`
        .drop-zone { border: 2px dashed var(--border); transition: border-color 0.2s, background 0.2s; }
        .drop-zone.drop-active { border-color: var(--primary-dim); background: rgba(45, 212, 191, 0.06); }
      `}</style>
      <h2 className="h2">Your reports</h2>
      {loading ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <div className="skeleton" style={{ height: "48px" }} />
          <div className="skeleton" style={{ height: "48px" }} />
          <div className="skeleton" style={{ height: "48px" }} />
        </div>
      ) : reports.length === 0 ? (
        <p className="muted">No reports yet. Upload one above.</p>
      ) : (
        <div className="table-wrap animate-slide-up">
          <table className="data">
            <thead>
              <tr>
                <th>File</th>
                <th>Lab</th>
                <th>Date</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {reports.map((r) => (
                <tr key={r.id}>
                  <td>
                    <Link to={`/reports/${r.id}`} style={{ fontWeight: 600 }}>
                      {r.filename}
                    </Link>
                  </td>
                  <td>{r.lab_name || "—"}</td>
                  <td>{r.report_date || "—"}</td>
                  <td>
                    <span
                      style={{
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        color:
                          r.status === "done"
                            ? "var(--normal)"
                            : r.status === "failed"
                              ? "var(--danger)"
                              : "var(--warn)",
                      }}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td>
                    <Link to={`/reports/${r.id}`} className="btn btn-ghost" style={{ padding: "0.35rem 0.75rem" }}>
                      Open
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
