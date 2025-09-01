// import styled from "@emotion/styled";
// import type { PokemonDataProps } from "../types/pokemon";
// import { RiStarFill } from "react-icons/ri";
// import { colors } from "../styles/colors";
// import { LiaRulerVerticalSolid } from "react-icons/lia";
// import { FaWeight } from "react-icons/fa";
// import { TypeBadge, typeColors } from "../styles/Search";

// const getTypeColor = (typeName: string): string => {
//   return typeColors[typeName.toLowerCase()] || typeColors.unknown;
// };

// function formatId(id: number | string) {
//   id = String(id);
//   return id.length < 2 ? `#00${id}` : id.length < 3 ? `#0${id}` : `#${id}`;
// }

// const PokeImage = styled.img`
//   max-width: 144px;
// `;

// const FavoriteButton = styled.button`
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 0.5rem;
//   background-color: #666666;
//   border: none;
//   border-radius: 0.8rem;
//   padding: 0.5rem 1rem;
//   font-family: poppins;
//   font-weight: bold;
//   color: white;
//   cursor: pointer;
// `;

// export default function PokemonData({
//   dataPokemon,
//   onAddFavorite,
//   onRemoveFavorite,
//   isFavorite,
// }: PokemonDataProps) {
//   const regularContent = (
//     <>
//       <RiStarFill color={colors.gray.light} /> Mark as favorite
//     </>
//   );

//   const favoriteContent = (
//     <>
//       <RiStarFill color={colors.yellow[500]} /> Remove Favorite
//     </>
//   );
//   console.log(dataPokemon.types);
//   return (
//     <div>
//       <h2>{dataPokemon.name}</h2>
//       <p>{formatId(dataPokemon.id)}</p>
//       <PokeImage
//         src={dataPokemon.sprites.other["official-artwork"].front_default}
//         alt=""
//       />
//       {dataPokemon.types.map((element) => (
//         <TypeBadge
//           key={element.slot}
//           style={{
//             backgroundColor: getTypeColor(element.type.name),
//           }}
//         >
//           {element.type.name}
//         </TypeBadge>
//       ))}
//       <p>
//         <LiaRulerVerticalSolid />
//         Heigth: {dataPokemon.height / 10} m
//       </p>
//       <p>
//         <FaWeight />
//         Weight: {dataPokemon.weight / 10} kg
//       </p>
//       <FavoriteButton
//         onClick={() =>
//           isFavorite
//             ? onRemoveFavorite(dataPokemon)
//             : onAddFavorite(dataPokemon)
//         }
//       >
//         {isFavorite ? favoriteContent : regularContent}
//       </FavoriteButton>
//     </div>
//   );
// }

import styled from "@emotion/styled";
import type { PokemonDataProps } from "../types/pokemon";
import { RiStarFill } from "react-icons/ri";
import { colors } from "../styles/colors";
import { LiaRulerVerticalSolid } from "react-icons/lia";
import { FaWeight } from "react-icons/fa";
import { TypeBadge, typeColors } from "../styles/Search";

const getTypeColor = (typeName: string): string => {
  return typeColors[typeName.toLowerCase()] || typeColors.unknown;
};

function formatId(id: number | string) {
  id = String(id);
  return id.length < 2 ? `#00${id}` : id.length < 3 ? `#0${id}` : `#${id}`;
}

// Container principal del Pokémon
const PokemonContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 100%;
  max-width: 300px;
  margin: 0 auto;
`;

// Nombre del Pokémon
const PokemonName = styled.h2`
  font-family: Poppins, sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: #212121;
  margin: 0;
  margin-bottom: 0.25rem;
  text-transform: capitalize;
`;

// ID del Pokémon
const PokemonId = styled.p`
  font-family: Poppins, sans-serif;
  font-size: 0.875rem;
  color: ${colors.gray.medium};
  margin: 0;
  margin-bottom: 1rem;
  font-weight: 500;
`;

// Imagen del Pokémon
const PokeImage = styled.img`
  max-width: 144px;
  height: auto;
  margin-bottom: 1rem;
`;

// Container para los badges de tipo
const TypeContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
`;

// Container para las estadísticas (altura y peso)
const StatsContainer = styled.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 2rem;
`;

// Contenedor individual para cada estadística
const StatItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
`;

// Contenedor para valor e icono (horizontal)
const StatValueRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

// Icono de la estadística
const StatIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  color: ${colors.gray.medium};
`;

// Valor de la estadística
const StatValue = styled.span`
  font-family: Poppins, sans-serif;
  font-size: 0.875rem;
  font-weight: 600;
  color: #212121;
`;

// Label de la estadística
const StatLabel = styled.span`
  font-family: Poppins, sans-serif;
  font-size: 0.75rem;
  color: ${colors.gray.medium};
  text-transform: capitalize;
`;

// Botón de favoritos mejorado
const FavoriteButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background-color: ${colors.gray.medium};
  border: none;
  border-radius: 12rem;
  padding: 0.5rem 1rem;
  font-family: Poppins, sans-serif;
  font-weight: 600;
  font-size: 0.875rem;
  color: white;
  cursor: pointer;
  width: 100%;
  max-width: 200px;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: ${colors.pink[500]};
    transform: translateY(-1px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }
`;

export default function PokemonData({
  dataPokemon,
  onAddFavorite,
  onRemoveFavorite,
  isFavorite,
}: PokemonDataProps) {
  const regularContent = (
    <>
      <RiStarFill color={colors.gray.light} /> Mark as Favorite
    </>
  );

  const favoriteContent = (
    <>
      <RiStarFill color={colors.yellow[500]} /> Remove Favorite
    </>
  );

  return (
    <PokemonContainer>
      <PokemonName>{dataPokemon.name}</PokemonName>
      <PokemonId>{formatId(dataPokemon.id)}</PokemonId>
      
      <PokeImage
        src={dataPokemon.sprites.other["official-artwork"].front_default}
        alt={dataPokemon.name}
      />
      
      <TypeContainer>
        {dataPokemon.types.map((element) => (
          <TypeBadge
            key={element.slot}
            style={{
              backgroundColor: getTypeColor(element.type.name),
            }}
          >
            {element.type.name}
          </TypeBadge>
        ))}
      </TypeContainer>
      
      <StatsContainer>
        <StatItem>
          <StatValueRow>
            <StatIcon>
              <FaWeight />
            </StatIcon>
            <StatValue>{dataPokemon.weight / 10} kg</StatValue>
          </StatValueRow>
          <StatLabel>Weight</StatLabel>
        </StatItem>
        
        <StatItem>
          <StatValueRow>
            <StatIcon>
              <LiaRulerVerticalSolid />
            </StatIcon>
            <StatValue>{dataPokemon.height / 10} m</StatValue>
          </StatValueRow>
          <StatLabel>Height</StatLabel>
        </StatItem>
      </StatsContainer>
      
      <FavoriteButton
        onClick={() =>
          isFavorite
            ? onRemoveFavorite(dataPokemon)
            : onAddFavorite(dataPokemon)
        }
      >
        {isFavorite ? favoriteContent : regularContent}
      </FavoriteButton>
    </PokemonContainer>
  );
}