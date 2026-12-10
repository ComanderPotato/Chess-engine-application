import { Square } from "@/domain/chess/board/types.chess.js";
import { MoveFlag } from "@/domain/chess/movegen/move/move.constants.js";
import { Schema } from "mongoose";

export interface IMove {
  ply: number;
  from: Square;
  to: Square;
  flag: MoveFlag;

  elapsedTime: number;
  playedAt: Date;

  // san?: string; // optional algebraic notation
  // fenAfter: string;
  // playedAt: Date;
}
export const MoveSchema = new Schema<IMove>(
  {
    ply: { type: Number, required: true },
    from: { type: Number, required: true },
    to: { type: Number, required: true },
    flag: { type: Number, required: true },
    elapsedTime: { type: Number, required: true },
    playedAt: { type: Date, default: Date.now },
    // san: { type: String },
    // fenAfter: { type: String, required: true },
  },
  { _id: false }, // important: embedded subdocuments don't need their own IDs
);
