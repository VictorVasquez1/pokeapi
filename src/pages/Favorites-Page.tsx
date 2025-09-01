import styled from "@emotion/styled";
import type { Favorite } from "../types/favorite";
import { RiStarFill } from "react-icons/ri";
import { typeColors } from "../styles/Search"; // Importa directamente el objeto

type FavoritesPageProps = {
  favorites: Favorite[];
};

type PokeCardProps = {
  type: keyof typeof typeColors;
};

// Función para formatear el ID del Pokemon
function formatId(id: number | string) {
  id = String(id);
  return id.length < 2 ? `#00${id}` : id.length < 3 ? `#0${id}` : `#${id}`;
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1rem;
  width: 100%;
`;

const PageTitle = styled.h3`
  font-family: Poppins, sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: #212121;
  text-align: center;
  margin: 0;
`;

const FavoritesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  gap: 0.5rem;
  width: 100%;
`;

const PokeCard = styled.div<PokeCardProps>`
  background-color: white;
  border: 2px solid ${({ type }) => typeColors[type]};
  border-radius: 12px;
  padding: 0; /* Elimina todo el padding */
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  overflow: hidden; /* Evita que el contenido se salga */
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
`;

const StarIcon = styled.div`
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  color: #F59E0B;
`;

const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem;
  padding-bottom: 0.5rem;
  flex: 1;
`;

const PokemonId = styled.p`
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  font-family: Poppins, sans-serif;
  font-size: 0.75rem;
  font-weight: 500;
  color: #666666;
  margin: 0;
`;

const PokemonImage = styled.img`
  width: 4.5rem;
  height: 4.5rem;
  object-fit: contain;
  margin-top: 0.7rem;
`;

// Corregir el tipo aquí
const PokemonName = styled.div<PokeCardProps>`
  background-color: ${({ type }) => typeColors[type]};
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0 0 10px 10px; /* Solo redondea las esquinas de abajo */
  font-family: Poppins, sans-serif;
  font-size: 0.625rem;
  font-weight: 600;
  text-transform: capitalize;
  text-align: center;
  width: 100%;
  box-sizing: border-box;
`;

const FavoritesPage = ({ favorites }: FavoritesPageProps) => {
  return (
    <Wrapper>
      <PageTitle>Favorites</PageTitle>
      
      <FavoritesGrid>
        {favorites.map((fav) => {
          const pokeType = fav.pokemon_type as keyof typeof typeColors;
          return (
            <PokeCard key={fav.id} type={pokeType}>
              <StarIcon>
                <RiStarFill size={20} />
              </StarIcon>
              <PokemonId>{formatId(fav.pokemon_id)}</PokemonId>
              
              <CardContent>
                <PokemonImage 
                  src={fav.pokemon_avatar_url} 
                  alt={fav.pokemon_name} 
                />
              </CardContent>
              
              <PokemonName type={pokeType}>
                {fav.pokemon_name}
              </PokemonName>
            </PokeCard>
          );
        })}
      </FavoritesGrid>
    </Wrapper>
  );
};

export default FavoritesPage;