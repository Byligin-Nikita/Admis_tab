const DEFAULT_API_BASE = "http://localhost:5001";

const API_BASE =
  (import.meta?.env?.VITE_API_BASE && String(import.meta.env.VITE_API_BASE)) ||
  DEFAULT_API_BASE;

async function request(path, options) {
  const url = `${API_BASE}${path}`;
  let res;
  try {
    res = await fetch(url, options);
  } catch (_e) {
    throw new Error("Сервер недоступен. Проверьте, что backend запущен.");
  }

  let data = null;
  const contentType = res.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    data = await res.json().catch(() => null);
  } else {
    data = await res.text().catch(() => null);
  }

  if (!res.ok) {
    const message =
      (data && typeof data === "object" && data.error) ||
      `HTTP ${res.status}`;
    throw new Error(message);
  }

  return data;
}

export async function getEntries() {
  return request("/api/entries", { method: "GET" });
}

export async function createEntry(payload) {
  return request("/api/entries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
}

export async function updateEntry(id, payload) {
  return request(`/api/entries/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
}

export async function deleteEntry(id) {
  return request(`/api/entries/${id}`, { method: "DELETE" });
}

