import apiFetch from "./api-fetch";
import type { Favorite } from "../types/favorite";

export function createFavorite(data: Omit<Favorite, "id">) {
  return apiFetch<Favorite>("/favorites", { body: data });
}

export function removeFavorite(id:string | number) {
    return apiFetch(`/favorites/${id}`, {method: "DELETE"})
}

export function getFavorites() {
  return apiFetch<Favorite[]>("/favorites");
}