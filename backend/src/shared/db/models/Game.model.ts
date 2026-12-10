import { Schema, model, Types, HydratedDocument } from "mongoose";
import { IMove, MoveSchema } from "./Move.model.js";
import { IGamePlayers, PlayerSchema } from "./Player.model.js";
import { FENS } from "@/domain/chess/fen/fen.constants.js";

export type GameStatus = "active" | "inactive";

export interface IGameResult {
  winner: Types.ObjectId | null;
  reason: "checkmate" | "resignation" | "draw" | "timeout" | null;
}

export const GameResultSchema = new Schema<IGameResult>(
  {
    winner: { type: Schema.Types.ObjectId, ref: "User", default: null },
    reason: { type: String, default: null },
  },
  { _id: false },
);

export interface IGame {
  players: IGamePlayers;
  gameLengthMs: number;

  status: GameStatus;

  result: IGameResult;

  boardState: string;

  moves: IMove[];
  lastMoveAt: Date | null;

  createdAt: Date;
  updatedAt: Date;
}

export const GameSchema = new Schema<IGame>(
  {
    players: {
      white: {
        type: PlayerSchema,
        required: true,
      },
      black: {
        type: PlayerSchema,
        required: true,
      },
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
    result: {
      type: GameResultSchema,
      default: () => ({}),
    },

    boardState: {
      type: String,
      default: FENS.START,
    },
    // board: {
    //   type: BoardSchema,
    //   default: () => ({}),
    // },
    moves: {
      type: [MoveSchema],
      default: [],
    },
    gameLengthMs: {
      type: Number,
      default: 0,
    },
    lastMoveAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

export const GameModel = model<IGame>("Game", GameSchema);
export type GameDocument = HydratedDocument<IGame>;
