import type { LoginCredentials } from "../services/auth-services";

export interface CreateUserData {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
}

export interface OnLoginProps {
  onLogin: (credentials: LoginCredentials) => void;
}

export interface OnSignupProps {
  onSignup: (userData: CreateUserData) => void;
}

export interface onLogoutProps {
  onLogout: () => void;
}


export type UnauthenticatedAppProps = OnLoginProps & OnSignupProps;

