export interface UserResponse {
  id: number;
  username: string;
  email?: string;
  fullName?: string;
  phone?: string;
  role?: 'USER' | 'ADMIN' | string;
  status?: 'ACTIVE' | 'INACTIVE' | string;
  createdAt?: string;
}

export interface UserRequest {
  username: string;
  email?: string;
  password?: string;
  fullName?: string;
  phone?: string;
  role?: 'USER' | 'ADMIN' | string;
  status?: 'ACTIVE' | 'INACTIVE' | string;
}
