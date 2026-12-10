import {
  PIECE_COLOUR_BITS,
  PIECE_COLOURS,
} from "@/domain/chess/piece/piece.constants.js";
import { Next, Req, Res } from "@/shared/types/express.types.js";
import { MoveInputDTO } from "./move.types.js";
import { GameParams } from "../game.types.js";
import * as moveService from "./move.service.js";

export async function getLegalMoves(req: Req<GameParams>, res: Res) {
  const { gameId } = req.params;
  const moves = await moveService.queryLegalMoves(gameId);
  res.status(200).json({ moves });
}

export async function makeMoveOnBoard(
  req: Req<GameParams, MoveInputDTO>,
  res: Res,
) {
  const { gameId } = req.params;
  const moveInput = req.body;

  const updatedGame = await moveService.applyMove(gameId, moveInput);
  res.json({ updatedGame });
}
