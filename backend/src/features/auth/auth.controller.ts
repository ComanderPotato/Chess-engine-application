import { Req, Res, Next } from "@/shared/types/express.types.js";
import * as authService from "./auth.service.js";
import {
  ForgotPasswordDTO,
  LoginUserDTO,
  RegisterUserDTO,
  ResetAuthenticatedPasswordDTO,
  ResetPasswordDTO,
} from "./auth.types.js";
import { Unauthorized } from "@/shared/errors/client.error.js";

export async function login(req: Req<{}, LoginUserDTO>, res: Res) {
  const {
    user,
    userSession: session,
    token,
  } = await authService.authenticateUser(req.body);

  res.cookie("sessionId", token);
  res.status(200).json({ user: user });
}
export async function register(req: Req<{}, RegisterUserDTO>, res: Res) {
  const {
    user,
    userSession: session,
    token,
  } = await authService.handleRegistration(req.body);
  res.cookie("sessionId", token);
  res.status(201).json({ user: user });
}
export async function logout(req: Req, res: Res) {
  const userSessionId = req.cookies.sessionId;
  await authService.handleLogout(userSessionId);
  res.status(204).send();
}

export async function forgotPassword(
  req: Req<{}, ForgotPasswordDTO>,
  res: Res,
): Promise<void> {
  res.status(204).json({ ok: 204 });
}
export async function resetPassword(
  req: Req<{}, ResetPasswordDTO>,
  res: Res,
): Promise<void> {
  res.status(204).json({ ok: 204 });
}
export async function resetAuthenticatedPassword(
  req: Req<null, ResetAuthenticatedPasswordDTO>,
  res: Res,
): Promise<void> {
  const user = res.locals.user;
  if (!user) throw new Unauthorized("Unauthorized access");
  const updatedUser = await authService.handlePasswordReset(user, req.body);
  res.status(200).json({ updatedUser });
}
