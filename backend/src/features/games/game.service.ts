import {
  CreateGameDTO,
  BoardResponseDTO,
  GamePlayersDTO,
  MatchmakingResultDTO,
  UpdateGameDTO,
} from "./game.types.js";
import * as gameRepository from "./game.repository.js";
import * as userService from "../users/user.service.js";
import mongoose, { ClientSession } from "mongoose";
import { Board } from "@/domain/chess/board/board.chess.js";
import { NotFound } from "@/shared/errors/client.error.js";
import { PIECE_TYPES } from "@/domain/chess/piece/piece.constants.js";
import { getColour } from "@/domain/chess/piece/piece.chess.js";
import { parsePiecePlacement } from "@/domain/chess/fen/fen.parser.js";
import {
  pieceColourToString,
  pieceTypeToString,
} from "@/domain/chess/piece/piece.format.js";
import { squareToCoord } from "@/domain/chess/utils/coord.utils.js";
import { GameDocument } from "models/Game.model.js";
import { Move } from "@/domain/chess/movegen/move/move.types.js";
import {
  getFlag,
  getFrom,
  getTo,
} from "@/domain/chess/movegen/move/move.chess.js";
import { GameEntity } from "@/shared/types/game.types.js";
import { MongoId } from "@/shared/types/data.types.js";

export async function createNewGame(matchmakingResults: MatchmakingResultDTO) {
  const sideAssignment = Math.random() < 0.5;
  const createGameDTO: CreateGameDTO = {
    whiteId: sideAssignment
      ? matchmakingResults.player1Id
      : matchmakingResults.player2Id,
    blackId: sideAssignment
      ? matchmakingResults.player2Id
      : matchmakingResults.player1Id,
    gameLength: matchmakingResults.gameLength,
  };

  return await gameRepository.createGame(createGameDTO);
}

export async function handleGameDeletion() {}

export async function getGameById(gameId: string): Promise<GameEntity | null> {
  return await gameRepository.findGameById(gameId);
}
export async function getGamesByUserId(userId: MongoId) {
  return await gameRepository.findGamesByUserId(userId);
}

export async function getGamesBoardState(
  gameId: string,
): Promise<BoardResponseDTO> {
  const game = await gameRepository.findGameById(gameId);
  if (!game) throw new NotFound(`Game with id ${gameId} not found`);

  const { squares } = parsePiecePlacement(game.board.fen.split(" ")[0]!);
  const boardState: BoardResponseDTO = {
    gameId: gameId,

    occupancy: {},
    fen: game.board.fen,
    activeColour: game.board.activeColour,

    halfMoveClock: game.board.halfMoveClock,
    fullMoveClock: game.board.fullMoveClock,
    castlingRights: game.board.castlingRights,
  };

  for (const [square, occupancy] of squares.entries()) {
    if (occupancy === PIECE_TYPES.Empty) continue;
    boardState.occupancy[squareToCoord(square)] = {
      piece: pieceTypeToString(occupancy),
      colour: pieceColourToString(occupancy),
      square: square,
    };
  }
  return boardState;
}

export async function updateGamesMoves(
  gameId: string,
  move: Move,
): Promise<GameEntity | null> {
  const updatedGame = await gameRepository.updateMovesById(gameId, {
    ply: 0,
    from: getFrom(move),
    to: getTo(move),
    flag: getFlag(move),
    playedAt: new Date(),
  });
  if (!updatedGame)
    throw new NotFound(`Game with id ${gameId} not found: failed to update`);
  return updatedGame;
}
// export async function updateMoveList(
//   gameId: string,
//   move: IMove,
// ): Promise<void> {}

export async function updateGame(
  gameId: string,
  updates: UpdateGameDTO,
): Promise<GameDocument | null> {
  return await gameRepository.updateById(gameId, updates);
}

// export async function
