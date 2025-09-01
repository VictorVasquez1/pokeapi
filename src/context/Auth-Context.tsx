import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { createUser, getUser, updateUser } from "../services/user-service";
import * as auth from "../services/auth-services";
import type { CreateUserData } from "../types/auth";
import { tokenKey } from "../config";
import type { LoginCredentials } from "../services/auth-services";

interface UserType {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
}

interface AuthContextType {
  user: UserType | null; // Define UserType based on your user object shape
  signup: (formData: CreateUserData) => void;
  login: (credentials: LoginCredentials) => void;
  logout: () => void;
  updateUserProfile: (userData: Partial<CreateUserData>) => Promise<UserType>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function AuthProvider( {children}: {children:ReactNode}) {

  const [user, setUser] = useState<UserType | null>(null);

  useEffect(() => {
    getUser()
      .then((u) => setUser(u))
      .catch((error) => console.log(error));
  }, []);

  function login(credentials: auth.LoginCredentials) {
    auth.login(credentials)
      .then((u) => setUser(u))
      .catch((error) => console.log(error));
  }

  function signup(userData: CreateUserData) {
    createUser(userData)
      .then((u) => setUser(u))
      .catch((error) => console.log(error));
  }

  function logout() {
    auth.logout().then(() => {
      sessionStorage.removeItem(tokenKey);
      setUser(null);
    })
  }
  
  async function updateUserProfile(userData: Partial<CreateUserData>) {
  try {
    const updatedUser = await updateUser(userData);
    setUser(updatedUser);
    return updatedUser;
  } catch (error) {
    console.error("Error updating user profile:", error);
    throw error;
  }
  }

  return (
		<AuthContext.Provider value={{ user, login, signup, logout, updateUserProfile }}>
			{children}
		</AuthContext.Provider>);
}
 function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export { AuthProvider, useAuth };