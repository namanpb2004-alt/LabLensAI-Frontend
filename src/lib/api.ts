const RAW = import.meta.env.VITE_API_URL?.trim();
/** Use /api in dev (Vite proxy) or full URL e.g. http://127.0.0.1:8000 */
export const API_BASE = RAW || "/api";

function authHeaders(): HeadersInit {
  const t = localStorage.getItem("lablens_token");
  const h: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (t) h.Authorization = `Bearer ${t}`;
  return h;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public detail?: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function parseError(res: Response): Promise<string> {
  try {
    const j = await res.json();
    if (typeof j.detail === "string") return j.detail;
    if (Array.isArray(j.detail)) return j.detail.map((x: { msg?: string }) => x.msg).join(", ");
    return res.statusText;
  } catch {
    return res.statusText;
  }
}

export async function apiFetch<T>(
  path: string,
  init?: RequestInit & { skipJson?: boolean }
): Promise<T> {
  const { skipJson, ...rest } = init || {};
  const res = await fetch(`${API_BASE}${path}`, {
    ...rest,
    headers: { 
      ...authHeaders(), 
      "ngrok-skip-browser-warning": "true",
      ...(rest.headers as object) 
    },
  });
  if (res.status === 204) return undefined as T;
  if (!res.ok) {
    const detail = await parseError(res);
    throw new ApiError(detail || "Request failed", res.status, detail);
  }
  if (skipJson) return undefined as T;
  return res.json() as Promise<T>;
}

// ── Auth ───────────────────────────────────────
export type TokenResponse = {
  access_token: string;
  token_type: string;
  expires_in: number;
};

export type User = {
  id: string;
  name: string;
  email: string;
  gender?: string | null;
  date_of_birth?: string | null;
  created_at: string;
  updated_at?: string | null;
};

export async function login(email: string, password: string) {
  return apiFetch<TokenResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function register(body: {
  name: string;
  email: string;
  password: string;
  date_of_birth?: string;
  gender?: string;
}) {
  return apiFetch<{
    message: string;
    user: User;
    token: TokenResponse;
  }>("/auth/register", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export async function getMe() {
  return apiFetch<User>("/auth/me");
}

export async function logout() {
  return apiFetch<{ message: string }>("/auth/logout", { method: "POST" });
}

export async function resetPassword(email: string, date_of_birth: string, new_password: string) {
  return apiFetch<{ message: string }>("/auth/reset-password", {
    method: "POST",
    body: JSON.stringify({ email, date_of_birth, new_password }),
  });
}

// ── Reports ────────────────────────────────────
export type LabValue = {
  id: string;
  test_name: string;
  value: number | null;
  raw_value: string | null;
  unit: string | null;
  normal_min: number | null;
  normal_max: number | null;
  status: string | null;
  ai_explanation: string | null;
  created_at: string;
};

export type Report = {
  id: string;
  user_id: string;
  filename: string;
  lab_name: string | null;
  report_date: string | null;
  patient_name: string | null;
  status: string;
  overall_summary: string | null;
  upload_date: string;
};

export type ReportDetail = Report & {
  lab_values: LabValue[];
  total_values: number;
  high_count: number;
  low_count: number;
  normal_count: number;
};

export async function listReports() {
  return apiFetch<{ reports: Report[]; total: number }>("/reports/");
}

export async function getReport(id: string) {
  return apiFetch<ReportDetail>(`/reports/${id}`);
}

export async function uploadReport(file: File) {
  const t = localStorage.getItem("lablens_token");
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch(`${API_BASE}/reports/upload`, {
    method: "POST",
    headers: t ? { Authorization: `Bearer ${t}` } : {},
    body: fd,
  });
  if (!res.ok) throw new ApiError(await parseError(res), res.status);
  return res.json() as Promise<{
    message: string;
    report_id: string;
    status: string;
    filename: string;
  }>;
}

export async function deleteReport(id: string) {
  return apiFetch<void>(`/reports/${id}`, { method: "DELETE", skipJson: true });
}

// ── Analysis ───────────────────────────────────
export type TrendPoint = {
  report_id: string;
  report_date: string | null;
  upload_date: string;
  value: number | null;
  status: string | null;
};

export type TrendSeries = {
  test_name: string;
  unit: string | null;
  normal_min: number | null;
  normal_max: number | null;
  data: TrendPoint[];
};

export type Summary = {
  total_reports: number;
  latest_report_id: string | null;
  high_count: number;
  low_count: number;
  normal_count: number;
  most_recent_date: string | null;
  flagged_tests: string[];
};

export async function getTrends() {
  return apiFetch<TrendSeries[]>("/analysis/trends");
}

export async function getSummary() {
  return apiFetch<Summary>("/analysis/summary");
}

export async function explainValue(valueId: string) {
  return apiFetch<{
    value_id: string;
    test_name: string;
    ai_explanation: string;
  }>(`/analysis/explain/${valueId}`, { method: "POST" });
}

// ── Chat ───────────────────────────────────────
export type ChatMessage = {
  id: string;
  user_id: string;
  report_id: string | null;
  role: string;
  content: string;
  created_at: string;
};

export async function getChatHistory(reportId: string) {
  return apiFetch<ChatMessage[]>(`/chat/${reportId}`);
}

export async function sendChat(reportId: string, message: string) {
  return apiFetch<{ reply: string }>(`/chat/${reportId}`, {
    method: "POST",
    body: JSON.stringify({ message }),
  });
}
