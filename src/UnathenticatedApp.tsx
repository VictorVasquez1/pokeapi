import React, { useState } from "react";
import LoginForm from "./components/login-form";
import SignupForm from "./components/Signup-Form";
import styled from "@emotion/styled";
import { colors } from "./styles/colors";
import { MobileContainer, MainContent } from "./styles/layout";

const Card = styled.div`
  border: 1px solid #000000;
  background-color: #F7F7F7;
`;

const WelcomeTitle = styled.h1`
  text-align: center;
  color: #000000;
  margin-top: 6.5rem;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
  font-weight: 700;
  font-family: Poppins, sans-serif;
  line-height: 2.125rem;
`;

const ActionButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${colors.gray["medium"]};
  text-align: center;
  width: 100%;
  padding: 1rem;
  font-size: 0.875rem; 
  font-family: Poppins, sans-serif;
  font-weight: 700;
  line-height: 1rem;
  
  &:hover {
    color: ${colors.pink[500]};
  }
`;

const UnathenticatedApp = () => {
  const [showLogin, setShowLogin] = useState(true);


  function handleActionClick(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    setShowLogin(!showLogin);
  }

  return (
    <MobileContainer>
      <MainContent>
        <Card>
          <WelcomeTitle>Welcome to Poke <br/>Collection</WelcomeTitle>
          {showLogin ? <LoginForm /> : <SignupForm />}
          <ActionButton onClick={handleActionClick}>
            {showLogin ? "Create Account" : "Log In"}
          </ActionButton>
        </Card>
      </MainContent>
    </MobileContainer>
  );
};

export default UnathenticatedApp;
