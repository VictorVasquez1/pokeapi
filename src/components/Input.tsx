// function Input({
//   id,
//   name,
//   type = "text",
//   value,
//   onChange,
//   placeholder,
//   label,
// }: {
//   id?: string;
//   name: string;
//   type?: string;
//   value: string;
//   onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
//   placeholder: string;
//   label?: string;
// }) {
//   return (
//     <div>
//       {label && <label htmlFor={id || name}>{label}</label>}
//       <input
//         type={type}
//         name={name}
//         id={id || name}
//         value={value}
//         onChange={onChange}
//         placeholder={placeholder}
//       />
//     </div>
//   );
// }

// export default Input;

import styled from "@emotion/styled";
import { colors } from "../styles/colors";

// Input Component Estilizado
export const StyledInput = styled.input`
  width: 100%;
  padding: 0.875rem 1rem;
  border: none;
  border-radius: 16px;
  font-size: 1rem;
  transition: all 0.3s ease;
  box-sizing: border-box; 
  height: 2rem;

  &:focus {
    outline: none;
    border-color: ${colors.pink[400]};
    background-color: white;
    box-shadow: 0 0 0 3px ${colors.pink[100]};
  }

  &::placeholder {
    color: colors.gray["medium"];
  }
`;

export const StyledLabel = styled.label`
  display: block;
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
`;


// Actualización del componente Input.tsx
function Input({
  id,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  label,
}: {
  id?: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  label?: string;
}) {
  return (
    <>
      {label && <StyledLabel htmlFor={id || name}>{label}</StyledLabel>}
      <StyledInput
        type={type}
        name={name}
        id={id || name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </>
  );
}

export default Input;