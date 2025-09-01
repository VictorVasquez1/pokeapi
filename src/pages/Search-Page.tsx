import { useState } from "react";
import Input from "../components/Input";
import { getPokemon } from "../services/pokeapi-service";
import type { Pokemon } from "../types/pokemon.ts";
import PokemonData from "../components/Pokemon-Data.tsx";
import type { Favorite } from "../types/favorite.ts";
import { SearchButton } from "../components/GrayButton.tsx";
import { ReadyDiv, SearchDiv } from "../styles/Search.ts";

type FetchStatus = "idle" | "success" | "error" | "pending";

type SearchState = {
  status: FetchStatus;
  data: Pokemon | null;
  error: string | null;
};

type SearchPageProps = {
  favorites: Favorite[];
  onAddFavorite: (pokemon: Pokemon) => void;
  onRemoveFavorite: (pokemon: Pokemon) => void;
};

const SearchPage = ({
  favorites,
  onAddFavorite,
  onRemoveFavorite,
}: SearchPageProps) => {
  const [query, setQuery] = useState("");
  const [state, setState] = useState<SearchState>({
    status: "idle",
    data: null,
    error: null,
  });
  const { status, data: pokemon, error } = state;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (query.length === 0) return;
    setState({ status: "pending", data: null, error: null });
    getPokemon(query)
      .then((data) => setState({ status: "success", data: data, error: null }))
      .catch((_error) =>
        setState({
          status: "error",
          data: null,
          error: "el Pokemon no existe! Intente de nuevo",
        })
      );
  }

  const isFavorite = favorites.find((fav) => fav.pokemon_name === pokemon?.name)
    ? true
    : false;

  return (
    <>
      <div>
        <form onSubmit={handleSubmit}>
          <SearchDiv>
            <Input
              name="query"
              placeholder="pokemon name"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <SearchButton>Search</SearchButton>
          </SearchDiv>
        </form>
        {status === "idle" && (
          <ReadyDiv>
            <img src="../../public/ready.png" width={"144px"}></img>
            <p>Ready to search</p>
          </ReadyDiv>
        )}
        {status === "pending" && "Loading..."}
        {status === "success" && (
        <ReadyDiv>
          <PokemonData
            dataPokemon={pokemon!}
            onAddFavorite={onAddFavorite}
            onRemoveFavorite={onRemoveFavorite}
            isFavorite={isFavorite}
          />
         </ReadyDiv> 
        )}
        {status === "error" && <p style={{ color: "red" }}>{error}</p>}
      </div>
    </>
  );
};

export default SearchPage;



