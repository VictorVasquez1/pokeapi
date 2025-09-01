import { useEffect, useState } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import FavoritesPage from "./pages/Favorites-Page.tsx";
import SearchPage from "./pages/Search-Page.tsx";
import {
  createFavorite,
  getFavorites,
  removeFavorite,
} from "./services/favorites-service.ts";
import type { Favorite } from "./types/favorite.ts";
import type { Pokemon } from "./types/pokemon.ts";
import { useAuth } from "./context/Auth-Context.tsx";
import { MobileContainer } from "./styles/layout.ts";
import styled from "@emotion/styled";
import { colors } from "./styles/colors.ts";
import UserPage from "./pages/User-Page.tsx";

const NavBar = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
  border: 1px solid ${colors.gray["dark"]};
  background-color: ${colors.gray["dark"]};
  bottom: 0;
  width: 100%;
  height: 3.5rem;
  margin-top: auto;
`;

const NavIcon = styled.img`
  width: 35px;
  height: 35px;
  cursor: pointer;
`;

// Componente separado que usa useLocation dentro del Router
const AppContent = () => {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const { logout } = useAuth();
  
  const location = useLocation();
  const isInUser = location.pathname === "/user";
  const isInHome = location.pathname === "/";
  const isInFavorites = location.pathname === "/favorites";

  function handleAddFavorite(pokemon: Pokemon) {
    if (!pokemon) return;
    const data = {
      pokemon_name: pokemon.name,
      pokemon_id: pokemon.id,
      pokemon_type: pokemon.types[0].type.name,
      pokemon_avatar_url:
        pokemon.sprites.other["official-artwork"].front_default,
    };
    createFavorite(data)
      .then((newFavorite) => setFavorites([...favorites, newFavorite]))
      .catch((error) => console.log(error));
  }

  function handleRemoveFavorite(pokemon: Pokemon) {
    if (!pokemon) return;
    const favorite = favorites.find(
      (favorite) => favorite.pokemon_name === pokemon.name
    );
    if (!favorite) return;
    removeFavorite(favorite.id).then(() => {
      const newFavorites = favorites.filter(
        (fav) => fav.pokemon_name !== pokemon.name
      );
      setFavorites(newFavorites);
    });
  }

  useEffect(() => {
    getFavorites().then((data) => setFavorites(data));
  }, []);

  return (
    <MobileContainer>
      <button onClick={logout}>Log out</button>
      <Routes>
        <Route
          path="/"
          element={
            <SearchPage
              favorites={favorites}
              onAddFavorite={handleAddFavorite}
              onRemoveFavorite={handleRemoveFavorite}
            />
          }
        />
        <Route
          path="/favorites"
          element={<FavoritesPage favorites={favorites} />}
        />
        <Route
          path="/user"
          element={<UserPage />}
        />
      </Routes>
      
      <NavBar>
        {/* <div style={{ display: 'flex', gap: '2rem' }}> */}
          <Link to='/user'>
          <NavIcon
            src={
              isInUser
                ? "../../public/UserOscuro.png"
                : "../../public/UserClaro.png"
            }
            alt="User"/>
          </Link>
          <Link to={'/'}>
            <NavIcon
              src={
                isInHome
                  ? "../../public/LupaOscura.png"
                  : "../../public/LupaClara.png"
              }
              alt="Search"/>
          </Link>
          <Link to={'/favorites'}>
            <NavIcon
              src={
                isInFavorites
                  ? "../../public/StarOscura.png"
                  : "../../public/StarClara.png"
              }
              alt="Star"/>
          </Link>
        {/* </div> */}
      </NavBar>
    </MobileContainer>
  );
};

const AuthenticatedApp = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
};

export default AuthenticatedApp;