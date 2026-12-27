const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(/\/$/, "");
export function apiUrl(path) { return `${API_URL}/api${path.startsWith("/") ? path : `/${path}`}`; }

export async function getAccessToken() {
  try {
    const response = await fetch(apiUrl("/auth/token"), { credentials: "include", cache: "no-store" });
    if (!response.ok) return null;
    const result = await response.json();
    return result.token || null;
  } catch { return null; }
}

export async function api(path, options = {}) {
  const { method = "GET", body, auth = false, headers = {} } = options;
  const requestHeaders = { ...headers };
  let requestBody = body;
  if (auth) {
    const token = await getAccessToken();
    if (!token) throw new Error("Your session has expired. Please sign in again.");
    requestHeaders.Authorization = `Bearer ${token}`;
  }
  if (body && !(body instanceof FormData)) requestHeaders["Content-Type"] = "application/json";
  if (body && !(body instanceof FormData)) requestBody = JSON.stringify(body);
  const response = await fetch(apiUrl(path), { method, headers: requestHeaders, body: requestBody, credentials: "include", cache: "no-store" });
  const contentType = response.headers.get("content-type") || "";
  const result = contentType.includes("application/json") ? await response.json() : await response.text();
  if (!response.ok) {
    const error = new Error(result?.message || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return result;
}
export { API_URL };
