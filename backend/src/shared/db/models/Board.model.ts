import { Schema } from "mongoose";

export type ActiveColour = "white" | "black";
export interface IBoard {
  fen: string;
  activeColour: ActiveColour;
  halfMoveClock: number;
  fullMoveClock: number;
  castlingRights: string;
}
export const BoardSchema = new Schema<IBoard>(
  {
    fen: { type: String, required: true },
    activeColour: { type: String, enum: ["white", "black"], required: true },
    halfMoveClock: { type: Number, required: true },
    fullMoveClock: { type: Number, required: true },
  },
  { _id: false },
);
