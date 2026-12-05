import { UserDocument } from "models/User.model.js";
import { PublicUserEntity, UserEntity } from "./user.types.js";

export function toUserEntity(user: UserDocument): UserEntity {
  return {
    id: user._id.toString(),
    username: user.username,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    elo: user.elo,
    country: user.country,
    games: [],
    profilePicture: user.profilePicture,
    friendRequests: user.friendRequests,
    friends: user.friends,
    createdAt: user.createdAt,
  };
}
export function toPublicUserEntity(user: UserDocument): PublicUserEntity {
  return {
    id: user._id.toString(),
    username: user.username,
    elo: user.elo,
    country: user.country,
    games: [],
    profilePicture: user.profilePicture,
    friends: user.friends,
    createdAt: user.createdAt,
  };
}
