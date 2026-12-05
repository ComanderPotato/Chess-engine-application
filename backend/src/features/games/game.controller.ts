// @ts-nocheck
import { Next, Req, Res } from "@/shared/types/express.types.js";
import { createUser } from "@/features/users/user.repository.js";
import * as gameService from "./game.service.js";
import mongoose from "mongoose";
import { Board } from "@/domain/chess/board/board.chess.js";
import { GameParams } from "./game.types.js";
import { BadRequest, NotFound } from "@/shared/errors/client.error.js";

export async function getGames(req: Req, res: Res) {
  const games = await gameService.getGamesByUserId(res.locals.user.id);
  res.status(200).json({ games });
}

export async function startGame(
  req: Req<null, { white: string; black: string }>,
  res: Res,
) {
  const { white, black } = req.body;
  const game = await gameService.createNewGame({
    player1Id: white,
    player2Id: black,
    gameLength: 10,
  });
  res.status(200).json({ game });
}

// Gets the game with the associated ID
export async function getGame(req: Req<GameParams>, res: Res) {
  const gameId = req.params.gameId;
  if (!gameId) throw new BadRequest("Incorrect path");
  const game = await gameService.getGameById(gameId);
  res.status(200).json({ game });
}

// Update the game with the associated ID
export async function updateGameState(req: Req, res: Res) {}

export async function getNewGame(req: Req, res: Res) {
  const board = new Board();

  res.status(200).json({ fen: board.toFen() });
}

export async function watchGame(req: Req<GameParams>, res: Res) {}

export async function getGamesBoardState(req: Req<GameParams>, res: Res) {
  const boardState = await gameService.getGamesBoardState(req.params.gameId);
  res.status(200).json({ state: boardState });
}

export async function removeGame(req: Req, res: Res) {}

export async function getReplay(req: Req, res: Res) {}

export async function getGameMoves(req: Req, res: Res) {}

export async function addMove(req: Req, res: Res) {}
