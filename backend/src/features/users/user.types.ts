import { IFriendRequests } from "models/FriendRequests.model.js";
import { IGame } from "models/Game.model.js";
import { IUser } from "models/User.model.js";
import { Types } from "mongoose";

export type FriendRequestDirection = "incoming" | "outgoing";
export type FriendRequestAction = "add" | "remove";

// export interface PublicUserEntity extends Pick<
//   IUser,
//   "username" | "firstName" | "lastName" | "profilePicture" | "elo" | "country"
// > {
//   id: string;
// }

export interface PublicUserEntity extends Omit<
  UserEntity,
  "email" | "firstName" | "lastName" | "friendRequests"
> {}
export interface UserEntity extends Omit<IUser, "passwordHash" | "updatedAt"> {
  id: string;
  games: IGame[];
}

// export interface UserEntity extends IUser {
//   id: string;
// }
export interface CreateUserDTO {
  username: string;
  email: string;
  passwordHash: string;

  firstName?: string;
  lastName?: string;
  profilePicture?: string;
  friends?: Types.ObjectId[];
  elo?: number;
  country?: string;
  friendRequests?: IFriendRequests;
}

export interface UpdateUserDTO {
  username?: string;
  email?: string;
  passwordHash?: string;
  firstName?: string;
  lastName?: string;
  profilePicture?: string;
  country?: string;
  elo?: number;
}
export interface UserCredentialsDTO {
  username: string;
  email: string;
  passwordHash: string;
}
