import "./StatusBadge.css";

export function StatusBadge({ status }: { status: string | null | undefined }) {
  const s = (status || "").toUpperCase();
  let cls = "badge-v2";
  let icon = "";
  
  if (s === "HIGH") {
    cls += " badge-v2-high";
    icon = "↑";
  } else if (s === "LOW") {
    cls += " badge-v2-low";
    icon = "↓";
  } else if (s === "NORMAL") {
    cls += " badge-v2-normal";
    icon = "✓";
  } else {
    cls += " badge-v2-unk";
  }

  return (
    <span className={cls}>
      <span className="badge-v2-icon">{icon}</span>
      <span className="badge-v2-text">{s || "—"}</span>
    </span>
  );
}
