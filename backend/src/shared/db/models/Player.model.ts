import { Schema, Types } from "mongoose";
import { IMessage, MessageSchema } from "./Message.model.js";
export interface IPlayer {
  user: Types.ObjectId;
  messages: IMessage[];
  timeRemaining: number;
}
export const PlayerSchema = new Schema<IPlayer>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    messages: {
      type: [MessageSchema],
      default: [],
    },
    timeRemaining: {
      type: Number,
      required: true,
    },
  },
  { _id: false },
);
