import { UserResponse } from "./user-response.interface";

export interface AuthResponse {
  userResponse: UserResponse;
  token: string;
}
