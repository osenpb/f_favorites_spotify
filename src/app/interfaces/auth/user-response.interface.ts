import { Role } from "./role.interface";

export interface UserResponse {
  id: number;
  username: string;
  email: string;
  role: Role;
}
