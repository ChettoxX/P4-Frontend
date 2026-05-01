import { apiFetch } from "./api";

const BASE_URL = "https://backend-p4-klvc.onrender.com";

export const login = async (email: string, password: string) => {
  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-nombre": "Diego Muñoz Robledo",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || data.error || "Error en el login");
  }

  const token = data.token || data.accessToken || data.data?.token;
  if (token) {
    localStorage.setItem("token", token);
  }
  return data;
};

export const register = async (username: string, email: string, password: string) => {
  const res = await fetch(`${BASE_URL}/api/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-nombre": "Diego Muñoz Robledo",
    },
    body: JSON.stringify({ username, email, password }),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || data.error || "Error en el registro");
  }

 
  const token = data.token || data.accessToken || data.data?.token;
  if (token) {
    localStorage.setItem("token", token);
  }
  return data;
};

export const logout = () => {
  localStorage.removeItem("token");
};