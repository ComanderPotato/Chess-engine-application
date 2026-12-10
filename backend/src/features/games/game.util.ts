import { GameDocument } from "models/Game.model.js";
import {
  BoardEntity,
  BoardResponseDTO,
  CreateGameDTO,
  GameEntity,
  GameResponseDTO,
  MatchmakingResultDTO,
  OccupancyMapResponseDTO,
} from "./game.types.js";
import { IGamePlayers } from "models/Player.model.js";
import { dateDiffInMs } from "@/shared/utils/time.util.js";
import { Board } from "@/domain/chess/board/board.chess.js";
import { PIECE_TYPES } from "@/domain/chess/piece/piece.constants.js";
import { squareToCoord } from "@/domain/chess/utils/coord.utils.js";
import {
  pieceColourToString,
  pieceTypeToString,
} from "@/domain/chess/piece/piece.format.js";
import {
  parseActiveColourFromFen,
  parseFullMoveClockFromFen,
  parseHalfMoveClockFromFen,
} from "@/domain/chess/fen/fen.parser.js";
import { toMoveEntity, toMoveResponse } from "./moves/move.util.js";
import { pieceToNotation } from "@/domain/chess/piece/piece.notation.js";

export function constructBoardOccupancy(fen: string): OccupancyMapResponseDTO {
  const board = new Board(fen);

  const occupancy: OccupancyMapResponseDTO = {};
  for (const [square, pieceAtSquare] of board._pieceAtSquare.entries()) {
    if (pieceAtSquare === PIECE_TYPES.Empty) continue;
    occupancy[squareToCoord(square)] = {
      piece: pieceTypeToString(pieceAtSquare).toLowerCase(),
      colour: pieceColourToString(pieceAtSquare).toLowerCase(),
      notation: pieceToNotation(pieceAtSquare),
    };
  }
  return occupancy;
}
export function toActiveColourResponse(
  activeColour: "White" | "Black",
): "white" | "black" {
  return activeColour.toLowerCase() as "white" | "black";
}
export function getBoardResponseDTO(game: GameEntity): BoardResponseDTO {
  const { fen } = game.board;
  const board = new Board(fen);

  const occupancy: OccupancyMapResponseDTO = {};
  for (const [square, pieceAtSquare] of board._pieceAtSquare.entries()) {
    if (pieceAtSquare === PIECE_TYPES.Empty) continue;
    occupancy[squareToCoord(square)] = {
      piece: pieceTypeToString(pieceAtSquare),
      colour: pieceColourToString(pieceAtSquare),
      notation: pieceToNotation(pieceAtSquare),
    };
  }
  return {
    fen,
    activeColour: pieceColourToString(board.activeColour),
  };
}
export function getBoardEntity(game: GameDocument): BoardEntity {
  const { boardState } = game;
  return {
    fen: boardState,
    activeColour: pieceColourToString(parseActiveColourFromFen(boardState)),
    halfMoveClock: parseHalfMoveClockFromFen(boardState),
    fullMoveClock: parseFullMoveClockFromFen(boardState),
  };
}
// export function updateMoveList(game: GameEntity, move: Move): GameEntity {
//   return {
//     ...game,
//     moves: [...game.moves, toMoveSchema(game, move)],
//     lastMoveAt: new Date(),
//   };
// }
export function assignPlayers(
  matchmakingResults: MatchmakingResultDTO,
): CreateGameDTO {
  const sideAssignment = Math.random() < 0.5;

  return {
    whiteId: sideAssignment
      ? matchmakingResults.player1Id
      : matchmakingResults.player2Id,
    blackId: sideAssignment
      ? matchmakingResults.player2Id
      : matchmakingResults.player1Id,
    gameLength: matchmakingResults.gameLength,
  };
}
export function updatePlayerClockOnMove(
  game: GameEntity,
  moveTimestamp: Date,
): IGamePlayers {
  const previousTime = game.lastMoveAt ? game.lastMoveAt : game.createdAt;
  const elapsedMs = dateDiffInMs(previousTime, moveTimestamp);
  const activePlayer = game.players[game.board.activeColour];
  return {
    ...game.players,
    [game.board.activeColour]: {
      ...activePlayer,
      timeRemainingMs: Math.max(0, activePlayer.timeRemainingMs - elapsedMs),
    },
  };
}
export function updateGameOnMove(game: GameEntity): GameEntity {
  const moveTimestamp = new Date();
  return {
    ...game,
    players: updatePlayerClockOnMove(game, moveTimestamp),
  };
}
export function constructPlayers(game: GameDocument): IGamePlayers {
  const { white, black } = game.players;
  return {
    white: {
      user: white.user,
      messages: white.messages,
      timeRemainingMs: white.timeRemainingMs,
    },
    black: {
      user: black.user,
      messages: black.messages,
      timeRemainingMs: black.timeRemainingMs,
    },
  };
}
export function toGameResponse(game: GameEntity): GameResponseDTO {
  return {
    id: game.id,
    players: {
      white: game.players.white,
      black: game.players.black,
    },
    board: getBoardResponseDTO(game),
    result: game.result,
    moves: game.moves.map((move) => toMoveResponse(move)),
    lastMoveAt: game.lastMoveAt,
    gameLengthMs: game.gameLengthMs,
    status: game.status,
    createdAt: game.createdAt,
    updatedAt: game.updatedAt,
  };
}
export function toGameEntity(game: GameDocument): GameEntity {
  return {
    id: game._id.toString(),
    players: constructPlayers(game),
    board: getBoardEntity(game),
    result: game.result,
    gameLengthMs: game.gameLengthMs,
    status: game.status,
    moves: game.moves.map((move) => toMoveEntity(move)),
    createdAt: game.createdAt,
    lastMoveAt: game.lastMoveAt,
    updatedAt: game.updatedAt,
  };
}
