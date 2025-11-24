import { getAccessToken, setAccessToken, clearTokens } from "./tokenStorage";

let isRefreshing = false;
let refreshQueue: Array<() => void> = [];

async function refreshAccessToken() {
  if (isRefreshing) {
    return new Promise<void>((resolve) => refreshQueue.push(resolve));
  }

  isRefreshing = true;

  const res = await fetch("http://localhost:8555/login/refresh", {
    method: "POST",
    credentials: "include",
  });

  isRefreshing = false;

  if (!res.ok) {
    clearTokens();
    throw new Error("Refresh token expired");
  }

  const data = await res.json();
  setAccessToken(data.access_token);

  refreshQueue.forEach((resolve) => resolve());
  refreshQueue = [];
}

// ----------------------------------------------------

export async function apiFetch(
  url: string,
  options: RequestInit = {}
): Promise<Response> {
  const token = getAccessToken();
  const isMeRequest = url.includes("/me");

  const headers = new Headers(options.headers || {});
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const response = await fetch(url, {
    ...options,
    headers,
    credentials: "include",
  });

  // ----------------------------------------------------
  // 1. If no access token yet AND it's /me → do NOT refresh
  // ----------------------------------------------------
  if (!token && isMeRequest) {
    return response; // no infinite loop
  }

  // ----------------------------------------------------
  // 2. If not 401 → normal behavior
  // ----------------------------------------------------
  if (response.status !== 401) return response;

  // ----------------------------------------------------
  // 3. 401 for /me → DO NOT REFRESH → logged-out state
  // ----------------------------------------------------
  if (isMeRequest) {
    return response; // prevents infinite loop
  }

  // ----------------------------------------------------
  // 4. Try refresh for other requests
  // ----------------------------------------------------
  try {
    await refreshAccessToken();

    const retryToken = getAccessToken();
    const retryHeaders = new Headers(options.headers || {});
    retryHeaders.set("Authorization", `Bearer ${retryToken}`);

    return fetch(url, {
      ...options,
      headers: retryHeaders,
      credentials: "include",
    });
  } catch (err) {
    // Refresh token expired → force logout
    clearTokens();
    window.location.href = "/";
    throw err;
  }
}
