import { IUser } from "models/User.model.js";

declare module "socket.io" {
  interface Socket {
    user: IUser;
  }
}
