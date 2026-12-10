import {
  BoardResponseDTO,
  MatchmakingResultDTO,
  UpdateGameDTO,
  GameEntity,
  OccupancyMapResponseDTO,
  UpdateGameStateDTO,
} from "./game.types.js";
import * as gameRepository from "./game.repository.js";
import { NotFound } from "@/shared/errors/client.error.js";
import { GameDocument } from "models/Game.model.js";
import { Move } from "@/domain/chess/movegen/move/move.types.js";
import {
  getFlag,
  getFrom,
  getTo,
} from "@/domain/chess/movegen/move/move.chess.js";
import { MongoId } from "@/shared/types/data.types.js";
import {
  assignPlayers,
  getBoardResponseDTO,
  toGameEntity,
  constructBoardOccupancy,
} from "./game.util.js";
import { IMove } from "models/Move.model.js";

export async function createNewGame(matchmakingResults: MatchmakingResultDTO) {
  const createGameDTO = assignPlayers(matchmakingResults);
  const newGame = await gameRepository.createGame(createGameDTO);
  return toGameEntity(newGame);
}

export async function getAllGames(): Promise<GameEntity[]> {
  const games = await gameRepository.findAllGames();
  return games.map((game) => toGameEntity(game));
}
export async function handleGameDeletion() {}

export async function getGameById(gameId: string): Promise<GameEntity | null> {
  const game = await gameRepository.findGameById(gameId);
  if (!game) throw new NotFound(`Error finding game with id: ${gameId}`);
  return toGameEntity(game);
}
export async function getGamesByUserId(userId: MongoId) {
  return await gameRepository.findGamesByUserId(userId);
}

export async function fetchBoardOccupancy(
  gameId: string,
): Promise<OccupancyMapResponseDTO> {
  const game = await gameRepository.findGameById(gameId);
  if (!game) throw new NotFound(`Game with id ${gameId} not found`);

  return constructBoardOccupancy(game.boardState);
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
    elapsedTime: 0,
  });
  if (!updatedGame)
    throw new NotFound(`Game with id ${gameId} not found: failed to update`);
  return toGameEntity(updatedGame);
}
// export async function updateMoveList(
//   gameId: string,
//   move: IMove,
// ): Promise<void> {}

export async function appendMove(
  gameId: string,
  updatedGameState: UpdateGameStateDTO,
): Promise<GameDocument | null> {
  return await gameRepository.updateGameStateById(gameId, updatedGameState);
}
// export async function updateGameMovesList(
//   gameId: string,
//   move: IMove,
// ): Promise<GameEntity | null> {}
// export async function updateGame(
//   gameId: string,
//   updates: UpdateGameDTO,
// ): Promise<GameDocument | null> {
//   return await gameRepository.updateById(gameId, updates);
// }

// export async function
