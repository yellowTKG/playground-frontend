import { apiFetch } from "./client";

const BASE = "http://localhost:8555/login";

export async function login(username: string, password: string) {
  const response = await fetch(`${BASE}/token`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ username, password }),
  });

  if (!response.ok) {
    throw new Error("Login failed");
  }

  return await response.json();
}

export async function logout() {
  await fetch(`${BASE}/logout`, {
    method: "POST",
    credentials: "include",
  });
}

export async function getMe() {
  const response = await apiFetch(`${BASE}/users/me`, {
    method: "GET",
    credentials: "include",
  });

  if (!response.ok) return null;
  return await response.json();
}
