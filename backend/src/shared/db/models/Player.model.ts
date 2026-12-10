import { Schema, Types } from "mongoose";
import { IMessage, MessageSchema } from "./Message.model.js";

export interface IGamePlayers {
  white: IPlayer;
  black: IPlayer;
}
export interface IPlayer {
  user: Types.ObjectId;
  messages: IMessage[];
  timeRemainingMs: number;
}
export const PlayerSchema = new Schema<IPlayer>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    messages: {
      type: [MessageSchema],
      default: [],
    },
    timeRemainingMs: {
      type: Number,
      required: true,
    },
  },
  { _id: false },
);
