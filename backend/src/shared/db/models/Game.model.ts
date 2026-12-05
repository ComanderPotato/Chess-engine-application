import { Schema, model, Types, HydratedDocument } from "mongoose";
import { IMove, MoveSchema } from "./Move.model.js";
import { BoardSchema, IBoard } from "./Board.model.js";
import { IPlayer, PlayerSchema } from "./Player.model.js";

export type GameStatus = "active" | "inactive";
export type GameResult = "white" | "black" | "draw" | null;
export interface IGame {
  players: {
    white: IPlayer;
    black: IPlayer;
  };
  status: GameStatus;
  result?: GameResult;
  winner?: Types.ObjectId | null;
  moves: IMove[];
  board: IBoard;
  createdAt: Date;
  updatedAt: Date;
}

export const GameSchema = new Schema<IGame>(
  {
    players: {
      white: {
        type: PlayerSchema,
      },
      black: {
        type: PlayerSchema,
      },
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "inactive",
    },
    winner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    board: {
      type: BoardSchema,
    },
    moves: {
      type: [MoveSchema],
      default: [],
    },
    result: {
      type: String,
      enum: ["white", "black", "draw"],
      default: null,
    },
  },
  { timestamps: true },
);

export const GameModel = model<IGame>("Game", GameSchema);
export type GameDocument = HydratedDocument<IGame>;
