import { IGame } from "models/Game.model.js";
import { MoveEntity, MoveResponseDTO } from "./moves/move.types.js";
import { PieceColourStr } from "@/domain/chess/piece/piece.format.js";
import { IGamePlayers, IPlayer } from "models/Player.model.js";
import { IMove } from "models/Move.model.js";

// Id
// players {id, messages, timeRemaining} Or have seperate for clock
// board state {fen, halfMoveClock, fullMoveClock,

export enum GameLength {
  ONE_MINUTE = 60000,
  THREE_MINUTE = 180000,
  FIVE_MINUTE = 300000,
}

export interface BoardEntity {
  fen: string;
  activeColour: PieceColourStr;
  halfMoveClock: number;
  fullMoveClock: number;
}

export interface GameEntity extends Omit<IGame, "boardState" | "moves"> {
  id: string;
  board: BoardEntity;
  moves: MoveEntity[];
}
// export interface GamePlayersDTO {
//   whitePlayer: Types.ObjectId;
//   blackPlayer: Types.ObjectId;
// }
//

export interface GameResponseDTO extends Omit<GameEntity, "board" | "moves"> {
  board: BoardResponseDTO;
  moves: MoveResponseDTO[];
}
export interface GameParams {
  gameId: string;
}
//
export interface CreateGameDTO {
  // white: IPlayer;
  // black: IPlayer;
  whiteId: string;
  blackId: string;
  gameLength: number;
}
export interface MatchmakingResultDTO {
  player1Id: string;
  player2Id: string;
  gameLength: number;
}

export type UpdateGameDTO = Partial<
  Omit<IGame, "createdAt" | "updatedAt" | "gameLength">
>;

export interface UpdateGameStateDTO {
  players: IGamePlayers;
  move: IMove;
  boardState: string;
  lastMoveAt: Date;
}
// export type UpdateGame = Partial<IGame>

// export interface UpdateGameDTO {
//   players?: {
//     white?: {
//       messages?: IMessage[];
//       timeRemainingMs?: number;
//     };
//     black?: {
//       messages?: IMessage[];
//       timeRemainingMs?: number;
//     };
//   };
//   status?: GameStatus;
//   result?: IGameResult;
//   boardState?: string;
//   moves?: IMove[];
//   lastMoveAt?: Date;
// }
//

export type OccupancyMapResponseDTO = Partial<
  Record<string, OccupancyResponseDTO>
>;
export interface OccupancyResponseDTO {
  piece: string;
  colour: string;
  notation: string;
}
export interface BoardResponseDTO {
  fen: string;
  activeColour: "white" | "black";

  // occupancy: Occupancy;
}
//
// // Limited information for players game history list
// export interface GameListResponseDTO {
//   white: string; // ID
//   black: string; // ID
//   result: IGameResult;
//   createdAt: Date;
// }
