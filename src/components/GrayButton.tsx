import styled from "@emotion/styled";
import { colors } from "../styles/colors";

export const GrayButton = styled.button`
  background: ${colors.gray["medium"]};
  border: none;
  border-radius: 1rem;
  cursor: pointer;
  color: ${colors.gray["medium"]};
  text-align: center;
  width: 100%;
  font-size: 0.875rem; 
  font-family: Poppins, sans-serif;
  font-weight: 700;
  line-height: 1rem;
  color: white;
  height: 2rem;
  
  &:hover {
    color: ${colors.pink[500]};
  }
`;

export const SearchButton = styled.button`
  background: ${colors.gray["medium"]};
  border: none;
  border-radius: 1rem;
  cursor: pointer;
  color: ${colors.gray["medium"]};
  text-align: center;
  width: 60%;
  font-size: 0.875rem; 
  font-family: Poppins, sans-serif;
  font-weight: 700;
  line-height: 1rem;
  color: white;
  height: 2rem;
  margin-left: 0.5rem;
  
  &:hover {
    color: ${colors.pink[500]};
  }
`;