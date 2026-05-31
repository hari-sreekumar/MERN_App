export type User = {
  id: string;
  email: string;
  username: string;
  password?: string;
};

export interface UserRegistrationData {
  username: string;
  email: string;
  password: string;
}

export interface ApiResponse {
  message: string;
  error?: string;
  user?: User;
}
