import { FENS } from "@/domain/chess/fen/fen.constants.js";
import { Schema } from "mongoose";

export interface IBoard {
  fen: string;
  halfMoveClock: number;
  fullMoveClock: number;
}
export const BoardSchema = new Schema<IBoard>(
  {
    fen: { type: String, default: FENS.START },
    halfMoveClock: { type: Number, default: 0 },
    fullMoveClock: { type: Number, default: 1 },
  },
  { _id: false },
);
