import { Piece } from "@/domain/chess/piece/piece.types.js";
import { GameResult, GameStatus, IGame } from "models/Game.model.js";
import { IMove } from "models/Move.model.js";
import { Types } from "mongoose";

export interface GameEntity extends Omit<IGame, "updatedAt"> {
  id: string;

  ["board"]: {
    fen: string;
    activeColour: "white" | "black";
    halfMoveClock: number;
    fullMoveClock: number;
    castlingRights: string;
  };
}
export interface GamePlayersDTO {
  whitePlayer: Types.ObjectId;
  blackPlayer: Types.ObjectId;
}

export interface GameParams {
  gameId: string;
}

export interface CreateGameDTO {
  whiteId: string;
  blackId: string;
  gameLength: number;
}
export interface MatchmakingResultDTO {
  player1Id: string;
  player2Id: string;
  gameLength: number;
}

export interface UpdateGameDTO {
  board: {
    fen?: string;
    activeColour?: "white" | "black";

    halfMoveClock?: number;
    fullMoveClock?: number;
    castlingRights?: string;
  };
  currentBoard?: string;
  status?: GameStatus;
  result?: GameResult;
}

export interface BoardResponseDTO {
  gameId: string;
  fen: string;
  occupancy: Partial<
    Record<
      string,
      {
        piece: string;
        colour: string;
        square: number;
      }
    >
  >;
  activeColour: "white" | "black";
  halfMoveClock: number;
  fullMoveClock: number;
  castlingRights: string;
}
