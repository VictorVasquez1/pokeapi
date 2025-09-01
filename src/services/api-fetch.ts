import { tokenKey, BASE_URI } from "../config.ts";

export interface ApiFetchOptions {
  method?: string;
  headers?: Record<string, string>; // un objeto con pares clave-valor
  body?: unknown; // puede ser cualquier cosa (lo stringifyamos si existe)
}

export default async function apiFetch<T = any>(
  endpoint: string,
  { method, headers, body }: ApiFetchOptions = {}
): Promise<T> {
  const token = sessionStorage.getItem(tokenKey);

  if (token) {
    headers = {
      Authorization: `Bearer ${token}`,
      ...headers,
    };
  }

  if (body) {
    headers = {
      "Content-Type": "application/json",
      ...headers,
    };
  }

  const config: RequestInit = {
    method: method || (body ? "POST" : "GET"),
    headers,
    body: body ? JSON.stringify(body) : null,
  };

  const response = await fetch(BASE_URI + endpoint, config);

  let data;
  if (!response.ok) {
    if(sessionStorage.getItem(tokenKey) && response.status === 401){
    sessionStorage.removeItem(tokenKey);
    window.location.reload();
    }
    try {
      data = await response.json();
    } catch (error) {
      throw new Error(response.statusText);
    }
    if(typeof data.errors === "object"){
      const errors = Object.entries(data.errors);
      const messages = errors.map(([key,value]) => `${key} ${value}`);
      data.errors = messages;
    }
    throw new Error(data.errors);
  }

  try {
    data = await response.json();
  } catch (error) {
    data = response.statusText;
  }

  return data as T;
}

