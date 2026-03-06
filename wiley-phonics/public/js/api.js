const API_BASE = "http://localhost:8080/api";

async function apiPost(path, data) {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if (!res.ok) {
      return { error: json.error || json.message || "Server error" };
    }
    return json;
  } catch (err) {
    console.error("API Error:", err);
    return { error: `Connection failed: ${err.message}. Is the backend running on http://localhost:8080?` };
  }
}

async function apiGet(path) {
  try {
    const res = await fetch(`${API_BASE}${path}`);
    const json = await res.json();
    if (!res.ok) {
      return { error: json.error || json.message || "Server error" };
    }
    return json;
  } catch (err) {
    console.error("API Error:", err);
    return { error: `Connection failed: ${err.message}. Is the backend running?` };
  }
}
