export interface User {
  id?: number;
  username: string;
  firstName?: string;
  lastName?: string;
  country?: string;
  password?: string;
  role?: 'ADMIN' | 'USER';
}

export interface AuthResponse {
  token: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  firstName: string;
  lastName: string;
  country: string;
}
