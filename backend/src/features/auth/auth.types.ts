import { UserSessionEntity } from "../user-sessions/user-session.types.js";
import { UserEntity } from "../users/user.types.js";

export interface RegisterUserDTO {
  username: string;
  email: string;
  password: string;
}
export interface AuthResponseDTO {
  user: UserEntity;
  userSession: UserSessionEntity | null;
  token: string | null;
}
export interface LoginUserDTO {
  username: string;
  password: string;
  rememberMe: boolean;
}
export interface ForgotPasswordDTO {
  email: string;
}
export interface ResetPasswordDTO {
  token: string;
  newPassword: string;
}
export interface ResetAuthenticatedPasswordDTO {
  oldPassword: string;
  newPassword: string;
}
