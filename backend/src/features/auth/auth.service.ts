import * as userService from "../users/user.service.js";
import * as userSessionService from "../user-sessions/user-session.service.js";
import { IUserSession } from "models/User-Session.model.js";
import { IUser } from "models/User.model.js";
import { hashPassword, verifyPassword } from "./auth.crypto.js";
import {
  BadRequest,
  NotFound,
  Unauthorized,
} from "@/shared/errors/client.error.js";
import mongoose from "mongoose";
import {
  AuthResponseDTO,
  LoginUserDTO,
  RegisterUserDTO,
  ResetAuthenticatedPasswordDTO,
} from "./auth.types.js";
import { UserEntity } from "../users/user.types.js";
import { UserSessionEntity } from "../user-sessions/user-session.types.js";
import * as userRepository from "../users/user.repository.js";
import { toUserEntity } from "../users/user.util.js";

export async function authenticateUser(
  credentials: LoginUserDTO,
): Promise<AuthResponseDTO> {
  const { username, password } = credentials;
  const user = await verifyCredentials(username, password);

  if (!user) throw new Unauthorized("Invalid username or password");

  let userSession: UserSessionEntity | null = null;
  let token: string | null = null;
  if (credentials.rememberMe) {
    const results = await userSessionService.createUserSession(user.id);
    userSession = results.userSession;
    token = results.token;
  }

  return { user, userSession, token };
}

async function verifyCredentials(
  username: string,
  password: string,
): Promise<UserEntity | null> {
  const user = await userRepository.findByUsername(username);

  if (!user) return null;

  const isValid = await verifyPassword(password, user.passwordHash);

  return isValid ? toUserEntity(user) : null;
}

export async function handleRegistration(
  credentials: RegisterUserDTO,
): Promise<AuthResponseDTO> {
  const session = await mongoose.startSession();

  try {
    let response: AuthResponseDTO;

    await session.withTransaction(async () => {
      const passwordHash = await hashPassword(credentials.password);

      const user = await userService.createUser(
        {
          username: credentials.username,
          email: credentials.email,
          passwordHash,
        },
        session,
      );

      const { token, userSession } = await userSessionService.createUserSession(
        user.id,
        session,
      );

      response = {
        user,
        userSession,
        token,
      };
    });

    return response!;
  } finally {
    await session.endSession();
  }
}
export async function handlePasswordReset(
  user: UserEntity,
  resetPasswordDTO: ResetAuthenticatedPasswordDTO,
): Promise<UserEntity> {
  const fetchedUser = await userRepository.findByEmail(user.email);

  if (!fetchedUser) throw new NotFound("Error");
  const oldPasswordMatch = await verifyPassword(
    resetPasswordDTO.oldPassword,
    fetchedUser.passwordHash,
  );
  if (!oldPasswordMatch) throw new BadRequest("Incorrect password");
  const newPasswordHash = await hashPassword(resetPasswordDTO.newPassword);
  const updatedUser = await userService.updateUserProfile(user.id, {
    passwordHash: newPasswordHash,
  });
  return updatedUser;
}
export async function handleLogout(token: string) {
  const userSession = await userSessionService.getSessionByToken(token);

  if (!userSession) throw new Unauthorized("User is not logged in");

  await userSessionService.invalidateSession(userSession.id);
}
// Find out where to put this (one fails all fail)
// const session = await mongoose.startSession();
//
// await session.withTransaction(async () => {
//   const user = await UserModel.create([userData], { session });
//
//   const sessionDoc = await SessionModel.create(
//     [{ userId: user[0]._id, tokenHash }],
//     { session }
//   );
// });
