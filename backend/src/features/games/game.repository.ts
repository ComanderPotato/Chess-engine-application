import { ClientSession } from "mongoose";
import {
  CreateGameDTO,
  UpdateGameDTO,
  UpdateGameStateDTO,
} from "./game.types.js";
import { GameDocument, GameModel } from "models/Game.model.js";
import { Internal } from "@/shared/errors/server.error.js";
import { MongoId } from "@/shared/types/data.types.js";
import { IMove } from "models/Move.model.js";
import { FENS } from "@/domain/chess/fen/fen.constants.js";
import { IGamePlayers } from "models/Player.model.js";

export async function createGame(
  createGameDTO: CreateGameDTO,
): Promise<GameDocument> {
  const game = await GameModel.create({
    players: {
      white: {
        user: createGameDTO.whiteId,
        timeRemainingMs: createGameDTO.gameLength,
      },
      black: {
        user: createGameDTO.blackId,
        timeRemainingMs: createGameDTO.gameLength,
      },
    },
  });

  return game;
}

// READ
export async function findAllGames(): Promise<GameDocument[]> {
  return await GameModel.find({});
}
export async function findGameById(
  gameId: MongoId,
): Promise<GameDocument | null> {
  return await GameModel.findById(gameId);
}
export async function findGamesByUserId(
  userId: MongoId,
): Promise<GameDocument[]> {
  return GameModel.find({
    $or: [{ "players.white.user": userId }, { "players.black.user": userId }],
  }).sort({ createdAt: -1 });
}

// UPDATE
export async function updateById(
  gameId: MongoId,
  updates: UpdateGameDTO,
  session: ClientSession | null = null,
): Promise<GameDocument | null> {
  return await GameModel.findByIdAndUpdate(gameId, updates, {
    returnDocument: "after", // Returns the updated documents
    runValidators: true, // Mongoose applies schema validation if applicable
    strict: true, // Reject extra fields
    session,
  });
}

export async function updateGameStateById(
  gameId: MongoId,
  updatedGameState: UpdateGameStateDTO,
): Promise<GameDocument | null> {
  const { move, boardState, players, lastMoveAt } = updatedGameState;
  return GameModel.findByIdAndUpdate(
    gameId,
    {
      $push: { moves: move },
      $set: {
        boardState,
        players,
        lastMoveAt: new Date(),
      },
    },
    { new: true },
  );
}
export async function updateMovesById(
  gameId: MongoId,
  move: IMove,
  session: ClientSession | null = null,
): Promise<GameDocument | null> {
  return await GameModel.findByIdAndUpdate(
    gameId,
    { $addToSet: { moves: move } },
    { returnDocument: "after", session },
  );
}

// DELETE
export async function deleteGameById(gameId: MongoId): Promise<boolean> {
  const deletedGame = await GameModel.findOneAndDelete({ gameId });
  if (!deletedGame) return false;
  return true;
}
