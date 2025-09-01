import { tokenKey } from "../config";
import type { CreateUserData } from "../types/auth";
import apiFetch from "./api-fetch";

export function createUser(userData: CreateUserData) {
  return apiFetch("/signup", { body: userData }).then((u) => {
    const { token, ...user } = u;
    sessionStorage.setItem(tokenKey, token);
    return user;
  });
}

export function getUser() {
  return apiFetch("/profile").then((u) => {
    const { _token, ...user } = u;
    return user;
  });
}


// Nueva función para actualizar el usuario
export function updateUser(userData: Partial<CreateUserData>) {
  return apiFetch("/profile", { 
    method: "PATCH", 
    body: userData 
  }).then((u) => {
    const { _token, ...user } = u;
    return user;
  });
}