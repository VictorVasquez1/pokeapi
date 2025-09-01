import { useState } from "react";
import { MainContent } from "../styles/layout";
import Input from "../components/Input";
import { GrayButton } from "../components/GrayButton";
import { useAuth } from "../context/Auth-Context";
import styled from "@emotion/styled";

const ProfileContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem 0;
`;

const ProfileTitle = styled.h1`
  font-size: 1.5rem;
  font-weight: bold;
  text-align: center;
  margin-bottom: 1.5rem;
  font-family: Poppins, sans-serif;
`;

const FormGroup = styled.div`
  margin-bottom: 1rem;
`;

const SuccessMessage = styled.p`
  color: green;
  text-align: center;
  margin-top: 1rem;
  font-family: Poppins, sans-serif;
`;

const ErrorMessage = styled.p`
  color: red;
  text-align: center;
  margin-top: 1rem;
  font-family: Poppins, sans-serif;
`;

const UserPage = () => {
  const { user, updateUserProfile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  
  const [formData, setFormData] = useState({
    email: user?.email || "",
    password: "",
    first_name: user?.first_name || "",
    last_name: user?.last_name || ""
  });

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
    // Limpiar mensajes cuando el usuario empiece a escribir
    if (message.text) {
      setMessage({ type: '', text: '' });
    }
  }

  async function handleUpdate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      // Preparar los datos para enviar (no enviar password si está vacío)
      const dataToUpdate: any = {
        email: formData.email,
        first_name: formData.first_name,
        last_name: formData.last_name,
      };

      // Solo incluir password si el usuario escribió algo
      if (formData.password.trim()) {
        dataToUpdate.password = formData.password;
      }

      // Llamar a la función del contexto para actualizar
      await updateUserProfile(dataToUpdate);
      
      // Limpiar el campo de password después de actualizar
      setFormData(prev => ({ ...prev, password: '' }));
      
      // Mostrar mensaje de éxito
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (error) {
      console.error("Error updating user:", error);
      // Mostrar mensaje de error
      setMessage({ 
        type: 'error', 
        text: error instanceof Error ? error.message : 'Failed to update profile' 
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <MainContent>
      <ProfileContainer>
        <ProfileTitle>Profile</ProfileTitle>
        
        <form onSubmit={handleUpdate}>
          <FormGroup>
            <Input 
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@mail.com"
              label="Email"   
            />
          </FormGroup>

          <FormGroup>
            <Input 
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Leave blank to keep current"
              label="New Password (optional)"   
            />
          </FormGroup>

          <FormGroup>
            <Input 
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              placeholder="First name"
              label="First Name"   
            />
          </FormGroup>

          <FormGroup>
            <Input 
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              placeholder="Last name"
              label="Last Name"   
            />
          </FormGroup>

          <GrayButton type="submit" disabled={loading}>
            {loading ? 'Updating...' : 'Update'}
          </GrayButton>
        </form>

        {message.type === 'success' && (
          <SuccessMessage>{message.text}</SuccessMessage>
        )}
        {message.type === 'error' && (
          <ErrorMessage>{message.text}</ErrorMessage>
        )}
      </ProfileContainer>
    </MainContent>
  );
};

export default UserPage;