export interface User {
  id: number;
  email: string;
  password: string;
  is_admin: boolean;
  created_at: Date;
}

export interface CreateUserDTO {
  email: string;
  password: string;
  is_admin?: boolean;
}

export interface LoginDTO {
  email: string;
  password: string;
}
