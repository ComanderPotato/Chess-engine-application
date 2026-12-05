import * as userService from "./user.service.js";
import * as gameService from "../games/game.service.js";
import { Next, Req, Res } from "@/shared/types/express.types.js";
import { NotFound, Unauthorized } from "@/shared/errors/client.error.js";
import { UpdateUserDTO } from "./user.types.js";
export async function dummy(req: Req, res: Res): Promise<void> {}
//
// export async function getUsers(req: Req, res: Res) {
//   const users = await userService.getUsers();
// }
//

// export async function getUserById(
//   req: Req<{ userId: string }>,
//   res: Res,
// ): void {
//   const user = await userService.getById(req.params.userId);
//   if (!user) {
//     throw new NotFound("User with id not found");
//   }
//   return user;
// }
//
// /:userId/games

export async function getUsersPublicProfile(
  req: Req<{ username: string }>,
  res: Res,
): Promise<void> {
  const userId = req.params.username;
  console.log("Hello");
  const user = await userService.getUsersPublicProfileByUsername(userId);
  res.status(200).json({ user });
}

export async function getUsersGames(
  req: Req<{ userId: string }>,
  res: Res,
): Promise<void> {
  const userId = req.params.userId;
  const games = await gameService.getGamesByUserId(userId);
  res.status(200).json({ games });
}
export async function getUsersFriends(req: Req<{ userId: string }>, res: Res) {
  const user = await userService.getUsersPublicProfileById(req.params.userId);
  // userService.populateFriends();
}
//
// export function sendFriendRequest(req: Req<{ userId: string }>, res: Res) {
//   const users = await userService.sendFriendRequest(req.params.userId);
// }
//
export async function getMyUserProfile(req: Req, res: Res) {
  const user = res.locals.user;
  if (!user) throw new Unauthorized("Unauthorized access");
  res.status(200).json({ user: user });
  // const user = await userService.getUsersPublicProfileById(userId);
  // res.status(200).json({ user });
}
//
export async function updateUserProfile(req: Req<{}, UpdateUserDTO>, res: Res) {
  const user = res.locals.user;
  if (!user) throw new Unauthorized("Unauthorized access");
  const userId = user.id;
  const updatedInformation = req.body;
  const updatedUser = await userService.updateUserProfile(
    userId,
    updatedInformation,
  );
  res.status(200).json({ user: updatedUser });
}
//
export async function deleteUser(req: Req, res: Res) {
  const user = res.locals.user;
  if (!user) throw new Unauthorized("User not authorized");
  const userId = user.id;
  const wasDeleted = await userService.deleteUserAccount(userId);
  res.status(204).json({ status: "ok" });
}
