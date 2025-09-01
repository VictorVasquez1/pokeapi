import { tokenKey } from "../config.ts";
import apiFetch from "./api-fetch.ts";

export interface LoginCredentials {
  email: string;
  password: string;
}

export function login(credentials: LoginCredentials) {
  return apiFetch("/login", { body: credentials }).then
  ((userData) => {
      const {token, ...user} = userData;
      sessionStorage.setItem(tokenKey, token);
      return user;
  })
}

export function logout() {
  return apiFetch("/logout", { method: "DELETE" })
}