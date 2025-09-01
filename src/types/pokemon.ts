export interface PokemonType {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    other: {
      ["official-artwork"]: {
        front_default: string;
      };
    };
  };
  types: PokemonType[];
}

export interface PokemonDataProps {
  dataPokemon: Pokemon;
  onAddFavorite: (pokemon:Pokemon) => void;
  onRemoveFavorite: (pokemon:Pokemon) => void;
  isFavorite: boolean;
}