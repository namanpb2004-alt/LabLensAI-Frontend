import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import * as api from "../lib/api";
import { API_BASE } from "../lib/api";
import { StatusBadge } from "../components/StatusBadge";

function RangeGauge({ value, min, max, status }: { value: number | null, min: number | null, max: number | null, status: string | null }) {
  if (value === null || min === null || max === null) return null;
  
  const range = max - min;

  // For the gauge, we want to show a bit of padding around the range
  // Let's say the bar represents [min - 0.5*range, max + 0.5*range]
  const displayMin = min - 0.2 * range;
  const displayMax = max + 0.2 * range;
  const displayRange = displayMax - displayMin;
  const displayPercent = Math.max(5, Math.min(95, ((value - displayMin) / displayRange) * 100));
  
  const minPercent = ((min - displayMin) / displayRange) * 100;
  const maxPercent = ((max - displayMin) / displayRange) * 100;

  let color = "var(--normal)";
  if (status?.toUpperCase() === "HIGH") color = "var(--high)";
  if (status?.toUpperCase() === "LOW") color = "var(--low)";

  return (
    <div className="gauge-container">
      <div className="gauge-track">
        <div 
          className="gauge-range" 
          style={{ left: `${minPercent}%`, width: `${maxPercent - minPercent}%` }}
        />
        <div 
          className="gauge-marker" 
          style={{ left: `${displayPercent}%`, backgroundColor: color, boxShadow: `0 0 10px ${color}` }}
        />
      </div>
      <div className="gauge-labels">
        <span>{min}</span>
        <span>{max}</span>
      </div>
      <style>{`
        .gauge-container { width: 100%; margin-top: 0.5rem; }
        .gauge-track { position: relative; height: 6px; background: rgba(255,255,255,0.05); border-radius: 3px; overflow: visible; }
        .gauge-range { position: absolute; height: 100%; background: rgba(255,255,255,0.1); border-radius: 3px; }
        .gauge-marker { position: absolute; top: -3px; width: 12px; height: 12px; border-radius: 50%; transform: translateX(-50%); border: 2px solid var(--bg-surface); z-index: 2; transition: all 0.3s ease; }
        .gauge-labels { display: flex; justify-content: space-between; font-size: 0.65rem; color: var(--text-muted); margin-top: 0.25rem; font-family: var(--mono); }
      `}</style>
    </div>
  );
}

export function ReportDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [report, setReport] = useState<api.ReportDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [explainId, setExplainId] = useState<string | null>(null);
  const [messages, setMessages] = useState<api.ChatMessage[]>([]);
  const [chatLoading, setChatLoading] = useState(false);
  const [chatInput, setChatInput] = useState("");
  
  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [selectedInsight, setSelectedInsight] = useState<{ name: string, text: string } | null>(null);

  const loadReport = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setErr("");
    try {
      const r = await api.getReport(id);
      setReport(r);
    } catch {
      setErr("Report not found or failed to load.");
      setReport(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  const loadChat = useCallback(async () => {
    if (!id) return;
    try {
      const m = await api.getChatHistory(id);
      setMessages(m);
    } catch {
      setMessages([]);
    }
  }, [id]);

  useEffect(() => {
    void loadReport();
  }, [loadReport]);

  useEffect(() => {
    void loadChat();
  }, [loadChat]);

  async function onExplain(valueId: string) {
    setExplainId(valueId);
    try {
      const res = await api.explainValue(valueId);
      setReport((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          lab_values: prev.lab_values.map((v) =>
            v.id === valueId ? { ...v, ai_explanation: res.ai_explanation } : v
          ),
        };
      });
      // If modal was open for this item, update it
      if (selectedInsight && report?.lab_values.find(v => v.id === valueId)?.test_name === selectedInsight.name) {
        setSelectedInsight({ name: selectedInsight.name, text: res.ai_explanation });
      }
    } catch {
      /* toast could go here */
    } finally {
      setExplainId(null);
    }
  }

  const openInsight = (name: string, text: string) => {
    setSelectedInsight({ name, text });
    setShowModal(true);
  };

  async function onSendChat() {
    if (!id || !chatInput.trim()) return;
    const text = chatInput.trim();
    setChatInput("");
    setErr("");
    setChatLoading(true);
    try {
      await api.sendChat(id, text);
      await loadChat();
    } catch (e) {
      setErr(e instanceof Error ? (e as any).detail || e.message : "Chat failed");
    } finally {
      setChatLoading(false);
    }
  }

  async function onDelete() {
    if (!id || !confirm("Delete this report and all chat history?")) return;
    try {
      await api.deleteReport(id);
      navigate("/reports", { replace: true });
    } catch {
      setErr("Could not delete report.");
    }
  }

  async function downloadFile() {
    if (!id) return;
    const t = localStorage.getItem("lablens_token");
    const res = await fetch(`${API_BASE}/reports/${id}/download`, {
      headers: {
        ...(t ? { Authorization: `Bearer ${t}` } : {}),
        "ngrok-skip-browser-warning": "true",
      },
    });
    if (!res.ok) {
      setErr("Download failed.");
      return;
    }
    const blob = await res.blob();
    const name = report?.filename || "report";
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (!id) return null;
  if (loading) return (
    <div className="animate-fade-in" style={{ padding: "1rem" }}>
      <div className="skeleton" style={{ height: "40px", width: "300px", marginBottom: "2rem" }} />
      <div className="report-layout">
        <div className="main-col">
           <div className="skeleton" style={{ height: "180px", borderRadius: "20px", marginBottom: "2rem" }} />
           <div className="skeleton" style={{ height: "500px", borderRadius: "20px" }} />
        </div>
        <div className="side-col">
           <div className="skeleton" style={{ height: "680px", borderRadius: "20px" }} />
        </div>
      </div>
    </div>
  );
  
  if (!report) return <p className="muted">{err || "Not found"}</p>;

  return (
    <div className="page-container">
      {/* Header Section */}
      <header className="report-header animate-fade-in">
        <div className="header-left">
          <Link to="/reports" className="back-link">
            <span className="icon">←</span> Reports
          </Link>
          <h1 className="report-title text-gradient">{report.filename}</h1>
        </div>
        <div className="header-actions">
          <button className="btn btn-ghost action-btn" onClick={() => void downloadFile()}>
            Download
          </button>
          <button className="btn btn-danger action-btn" onClick={() => void onDelete()}>
            Delete
          </button>
        </div>
      </header>

      {err ? <div className="error-banner">{err}</div> : null}

      <div className="report-layout animate-slide-up">
        {/* Main Content Column */}
        <div className="main-col">
          {/* Enhanced Summary Card */}
          <section className="card summary-card mesh-gradient">
            <div className="card-header">
              <h2 className="h2 section-title">Health Summary</h2>
              <div className="metadata-row">
                <span className="meta-item"><span className="meta-label">Lab</span> {report.lab_name || "Unknown"}</span>
                <span className="meta-separator">•</span>
                <span className="meta-item"><span className="meta-label">Date</span> {report.report_date || "—"}</span>
                <span className="meta-separator">•</span>
                <span className="meta-item"><span className="meta-label">Patient</span> {report.patient_name || "—"}</span>
              </div>
            </div>
            
            <div className="summary-content">
            <div className="summary-text">
              {(report.overall_summary || "Analyzing report data...").split('\n').map((line, i) => (
                <p key={i} style={{ marginBottom: line.trim() === '' ? '1.2rem' : '0.6rem', lineHeight: '1.7' }}>
                  {line.split(/(\*\*.*?\*\*)/).map((part, j) => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                      return <strong key={j} style={{ color: 'var(--primary)', fontWeight: '800' }}>{part.slice(2, -2)}</strong>;
                    }
                    return part;
                  })}
                </p>
              ))}
            </div>
            </div>

            <div className="stats-grid">
              <div className="stat-card high">
                <div className="stat-value">{report.high_count}</div>
                <div className="stat-label">High Flags</div>
              </div>
              <div className="stat-card low">
                <div className="stat-value">{report.low_count}</div>
                <div className="stat-label">Low Flags</div>
              </div>
              <div className="stat-card normal">
                <div className="stat-value">{report.normal_count}</div>
                <div className="stat-label">Optimal</div>
              </div>
            </div>
          </section>

          {/* Lab Values Section */}
          <section className="lab-values-section">
            <h2 className="h2 section-title">Detailed Lab Results</h2>
            
            <div className="values-container">
              {/* Desktop Table View */}
              <div className="table-view-wrapper">
                <table className="premium-table">
                  <thead>
                    <tr>
                      <th>Test Parameter</th>
                      <th>Result</th>
                      <th>Ref. Range</th>
                      <th>Status</th>
                      <th>AI Insights & Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.lab_values.map((v) => (
                      <tr key={v.id} className="table-row">
                        <td className="test-name-cell">
                          <div className="test-name">{v.test_name}</div>
                        </td>
                        <td className="value-cell">
                          <div className="result-value">
                            <span className="val">{v.value ?? v.raw_value ?? "—"}</span>
                            <span className="unit">{v.unit || ""}</span>
                          </div>
                        </td>
                        <td className="ref-cell">
                          <div className="ref-range">
                            {v.normal_min != null && v.normal_max != null ? (
                              <>
                                <span className="range-text">{v.normal_min} – {v.normal_max}</span>
                                <RangeGauge value={v.value} min={v.normal_min} max={v.normal_max} status={v.status} />
                              </>
                            ) : "—"}
                          </div>
                        </td>
                        <td>
                          <StatusBadge status={v.status} />
                        </td>
                        <td className="explanation-cell">
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <button 
                              className="btn-view-explanation"
                              onClick={() => openInsight(v.test_name, v.ai_explanation || "No automated insight available.")}
                            >
                              View Explanation
                            </button>
                            <button
                              className="reexplain-btn"
                              disabled={explainId === v.id}
                              onClick={() => void onExplain(v.id)}
                              title="Generate fresh AI insight"
                            >
                              {explainId === v.id ? <span className="spinner" /> : "↻"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card View */}
              <div className="mobile-view-wrapper">
                {report.lab_values.map((v) => (
                  <div key={v.id} className="value-mobile-card card glass-morphism">
                    <div className="card-top">
                      <div className="test-info">
                        <div className="test-name">{v.test_name}</div>
                        <div className="result-value">
                          <span className="val">{v.value ?? v.raw_value ?? "—"}</span>
                          <span className="unit">{v.unit || ""}</span>
                        </div>
                      </div>
                      <StatusBadge status={v.status} />
                    </div>
                    
                    <div className="card-mid">
                      <div className="ref-label">Reference Range: {v.normal_min != null && v.normal_max != null ? `${v.normal_min} – ${v.normal_max}` : "—"}</div>
                      <RangeGauge value={v.value} min={v.normal_min} max={v.normal_max} status={v.status} />
                    </div>

                    <div className="card-bottom">
                      <button 
                        className="btn btn-ghost" 
                        style={{ width: "100%", borderRadius: "12px", fontSize: "0.85rem" }}
                        onClick={() => openInsight(v.test_name, v.ai_explanation || "No automated insight available.")}
                      >
                        View AI Insight
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Chat Sidebar Column */}
        <div className="side-col">
          <aside className="card chat-panel glass-morphism">
            <div className="chat-header">
              <h2 className="h2 chat-title">LabLens Chat</h2>
              <div className="online-indicator"><span className="dot dot-normal" /> AI Medical Assistant</div>
            </div>
            
            <div className="chat-scroll-area">
              {messages.length === 0 ? (
                <div className="chat-welcome">
                  <div className="bot-avatar">🤖</div>
                  <p>I can help you understand these results. Try asking:</p>
                  <div className="suggestions">
                    <button onClick={() => setChatInput("What does this report say about my overall health?")}>Overall health?</button>
                    <button onClick={() => setChatInput("Explain the high/low values in simple terms.")}>Explain flags</button>
                    <button onClick={() => setChatInput("What lifestyle changes should I consider?")}>Lifestyle tips</button>
                  </div>
                </div>
              ) : (
                messages.map((m) => (
                  <div key={m.id} className={`chat-message ${m.role}`}>
                    <div className="message-bubble">{m.content}</div>
                  </div>
                ))
              )}
              {chatLoading && (
                <div className="chat-message assistant thinking">
                  <div className="message-bubble"><span className="thinking-dots"><span>.</span><span>.</span><span>.</span></span></div>
                </div>
              )}
            </div>

            <div className="chat-input-wrapper">
              <input
                className="chat-input"
                placeholder="Ask follow-up questions..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), void onSendChat())}
              />
              <button className="chat-send-btn" disabled={chatLoading} onClick={() => void onSendChat()}>
                {chatLoading ? <span className="spinner" /> : "↗"}
              </button>
            </div>
          </aside>
        </div>
      </div>

      {/* Insight Modal */}
      {showModal && selectedInsight && (
        <div className="modal-overlay animate-fade-in" onClick={() => setShowModal(false)}>
          <div className="modal-content animate-slide-up glass-morphism" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="h2">{selectedInsight.name}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="insight-tag">AI Medical Interpretation</div>
              <p className="insight-text">{selectedInsight.text}</p>
              <div className="modal-disclaimer">
                ⚠️ This is an AI-generated explanation for educational purposes. Always consult with a qualified medical professional for health decisions.
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-primary" style={{ width: "100%" }} onClick={() => setShowModal(false)}>Got it</button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .page-container { padding: 1.5rem; max-width: 1440px; margin: 0 auto; }
        
        /* Header */
        .report-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 1.5rem; margin-bottom: 2.5rem; }
        .back-link { font-size: 0.9rem; color: var(--text-muted); margin-bottom: 0.5rem; display: block; }
        .report-title { margin: 0; font-size: 2.5rem; font-weight: 900; }
        .header-actions { display: flex; gap: 0.75rem; }
        .action-btn { border-radius: 100px; padding: 0.6rem 1.5rem; font-size: 0.9rem; }

        /* Layout Grid */
        .report-layout { display: grid; grid-template-columns: minmax(0, 1fr) 380px; gap: 2.5rem; align-items: start; position: relative; }
        .main-col { min-width: 0; padding-right: 1rem; overflow: hidden; }
        .side-col { position: sticky; top: 1.5rem; align-self: start; width: 100%; max-width: 380px; }

        /* Prevent the chat sidebar from covering content when layout gets tight */
        .premium-table { width: 100%; table-layout: fixed; }
        .premium-table th,
        .premium-table td { overflow-wrap: anywhere; word-break: break-word; }

        /* Summary Card */
        .summary-card { padding: 2.5rem; border-radius: 24px; margin-bottom: 3rem; }
        .metadata-row { display: flex; gap: 1rem; align-items: center; margin-top: 0.5rem; }
        .meta-label { color: var(--text-muted); margin-right: 0.4rem; text-transform: uppercase; font-size: 0.7rem; font-weight: 700; }
        .meta-item { color: #fff; font-size: 0.9rem; font-weight: 500; }
        .meta-separator { color: rgba(255,255,255,0.1); }
        .summary-text { font-size: 1.15rem; line-height: 1.7; color: var(--text); margin: 1.5rem 0 2rem; font-weight: 400; opacity: 0.95; }

        .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
        .stat-card { padding: 1.25rem; border-radius: 16px; background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.05); text-align: center; }
        .stat-value { font-size: 2rem; font-weight: 800; margin-bottom: 0.25rem; }
        .stat-label { font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: var(--text-muted); letter-spacing: 0.05em; }
        .stat-card.high .stat-value { color: var(--high); }
        .stat-card.low .stat-value { color: var(--low); }
        .stat-card.normal .stat-value { color: var(--normal); }

        /* Lab Values Table */
        .section-title { font-size: 1.5rem; font-weight: 800; margin-bottom: 1.5rem; }
        .premium-table { width: 100%; border-collapse: separate; border-spacing: 0 0.75rem; margin-top: -0.75rem; }
        .premium-table th { padding: 1rem; color: var(--text-muted); font-size: 0.75rem; text-transform: uppercase; font-weight: 700; letter-spacing: 0.05em; border-bottom: 1px solid rgba(255,255,255,0.05); }
        .table-row { background: rgba(255,255,255,0.02); transition: all 0.2s ease; border-radius: 12px; }
        .table-row:hover { background: rgba(255,255,255,0.05); transform: scale(1.005); }
        .premium-table td { padding: 0.75rem 1rem; border-top: 1px solid rgba(255,255,255,0.05); border-bottom: 1px solid rgba(255,255,255,0.05); }
        .premium-table td:first-child { border-left: 1px solid rgba(255,255,255,0.05); border-top-left-radius: 12px; border-bottom-left-radius: 12px; }
        .premium-table td:last-child { border-right: 1px solid rgba(255,255,255,0.05); border-top-right-radius: 12px; border-bottom-right-radius: 12px; }
        
        .test-name { font-weight: 700; font-size: 0.95rem; color: #fff; }
        .result-value { display: flex; align-items: baseline; gap: 0.3rem; }
        .result-value .val { font-size: 1rem; font-weight: 800; color: var(--primary); }
        .result-value .unit { font-size: 0.75rem; color: var(--text-muted); font-weight: 500; }
        .ref-range { min-width: 120px; }
        .range-text { font-size: 0.8rem; font-family: var(--mono); color: #fff; opacity: 0.8; }
        
        .btn-view-explanation { background: rgba(0, 229, 255, 0.1); border: 1px solid rgba(0, 229, 255, 0.3); color: var(--primary); padding: 0.5rem 1rem; border-radius: 8px; font-size: 0.8rem; font-weight: 700; cursor: pointer; transition: all 0.2s; box-shadow: 0 0 10px rgba(0, 229, 255, 0.1); }
        .btn-view-explanation:hover { background: rgba(0, 229, 255, 0.2); border-color: var(--primary); transform: translateY(-1px); box-shadow: 0 0 15px rgba(0, 229, 255, 0.2); }

        .reexplain-btn { background: none; border: none; color: var(--text-muted); cursor: pointer; font-size: 1.1rem; transition: color 0.2s; }
        .reexplain-btn:hover { color: var(--primary); }

        /* Modal */
        .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(8px); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 2rem; }
        .modal-content { background: var(--bg-elevated); width: 100%; max-width: 550px; border-radius: 24px; padding: 2rem; position: relative; border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 20px 50px rgba(0,0,0,0.5); }
        .modal-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; }
        .modal-header h3 { margin: 0; font-size: 1.5rem; }
        .modal-close { background: none; border: none; color: var(--text-muted); font-size: 2rem; cursor: pointer; line-height: 1; padding: 0; margin-top: -5px; }
        .modal-close:hover { color: #fff; }
        .insight-tag { display: inline-block; background: rgba(0, 229, 255, 0.15); color: var(--primary); font-size: 0.65rem; font-weight: 800; padding: 0.3rem 0.6rem; border-radius: 6px; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 1rem; }
        .insight-text { font-size: 1.05rem; line-height: 1.6; color: var(--text); margin-bottom: 2rem; }
        .modal-disclaimer { background: rgba(255,255,255,0.03); padding: 1rem; border-radius: 12px; font-size: 0.8rem; color: var(--text-muted); line-height: 1.4; }

        /* Chat Panel */
        .chat-panel { height: 100%; display: flex; flex-direction: column; padding: 1.5rem; border-radius: 24px; box-shadow: 0 10px 40px rgba(0,0,0,0.4); }
        .chat-header { padding-bottom: 1rem; border-bottom: 1px solid rgba(255,255,255,0.05); margin-bottom: 1.5rem; }
        .chat-title { font-size: 1.2rem; margin: 0; }
        .online-indicator { font-size: 0.75rem; color: var(--text-muted); display: flex; align-items: center; margin-top: 0.25rem; }
        
        .chat-scroll-area { flex: 1; overflow-y: auto; padding-right: 0.5rem; display: flex; flex-direction: column; gap: 1rem; }
        .chat-welcome { text-align: center; padding: 2rem 1rem; }
        .bot-avatar { font-size: 2.5rem; margin-bottom: 1rem; }
        .suggestions { display: flex; flex-direction: column; gap: 0.5rem; margin-top: 1.5rem; }
        .suggestions button { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: var(--text); padding: 0.6rem; border-radius: 10px; font-size: 0.85rem; cursor: pointer; transition: all 0.2s; }
        .suggestions button:hover { background: var(--primary-glow); border-color: var(--primary); }

        .chat-message { max-width: 85%; display: flex; flex-direction: column; }
        .chat-message.user { align-self: flex-end; }
        .chat-message.assistant { align-self: flex-start; }
        .message-bubble { padding: 1rem; border-radius: 18px; line-height: 1.5; font-size: 0.95rem; }
        .user .message-bubble { background: var(--primary); color: #000; border-bottom-right-radius: 4px; font-weight: 500; }
        .assistant .message-bubble { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: #fff; border-bottom-left-radius: 4px; }
        
        .chat-input-wrapper { margin-top: 1.5rem; position: relative; }
        .chat-input { width: 100%; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1); border-radius: 100px; padding: 1rem 3.5rem 1rem 1.5rem; color: #fff; outline: none; transition: border-color 0.2s; }
        .chat-input:focus { border-color: var(--primary); }
        .chat-send-btn { position: absolute; right: 6px; top: 6px; width: 40px; height: 40px; border-radius: 50%; background: var(--primary); border: none; color: #000; font-size: 1.2rem; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: transform 0.2s; }
        .chat-send-btn:hover { transform: scale(1.1); }

        .thinking-dots span { animation: pulse 1.5s infinite; font-size: 1.5rem; line-height: 0; }
        .thinking-dots span:nth-child(2) { animation-delay: 0.2s; }
        .thinking-dots span:nth-child(3) { animation-delay: 0.4s; }

        /* Responsive */
        .mobile-view-wrapper { display: none; }
        @media (max-width: 1250px) {
          .report-layout { grid-template-columns: 1fr; gap: 2rem; }
          .side-col { position: static; height: auto; width: 100%; max-width: none; }
          .chat-panel { height: 600px; width: 100%; }
        }
        @media (max-width: 1400px) {
          .report-layout { grid-template-columns: 1fr; }
          .side-col { position: static; width: 100%; max-width: none; }
          .chat-panel { height: auto; min-height: 520px; width: 100%; }
        }
        @media (max-width: 768px) {
          .report-title { font-size: 1.8rem; }
          .summary-card { padding: 1.5rem; }
          .stats-grid { gap: 0.75rem; }
          .table-view-wrapper { display: none; }
          .mobile-view-wrapper { display: flex; flex-direction: column; gap: 1rem; }
          .value-mobile-card { padding: 1.25rem; }
          .card-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem; }
          .card-mid { margin-bottom: 1rem; }
          .ref-label { font-size: 0.75rem; color: var(--text-muted); margin-bottom: 0.5rem; }
          .insight-box { background: rgba(0,229,255,0.05); padding: 1rem; border-radius: 12px; border: 1px solid rgba(0,229,255,0.1); }
          .insight-tag { display: block; font-size: 0.65rem; font-weight: 800; text-transform: uppercase; color: var(--primary); margin-bottom: 0.4rem; letter-spacing: 0.05em; }
          .insight-box p { margin: 0; font-size: 0.85rem; line-height: 1.4; color: var(--text); opacity: 0.8; }
        }
      `}</style>
    </div>
  );
}
