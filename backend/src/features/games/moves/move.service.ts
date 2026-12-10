import { BadRequest, NotFound } from "@/shared/errors/client.error.js";
import * as gameService from "../game.service.js";
import { Board } from "@/domain/chess/board/board.chess.js";
import { generateLegalMoves } from "@/domain/chess/movegen/move/move.generator.js";
// import { IMove, IMoveResponse } from "./move.types.js";
import { getFrom, getTo } from "@/domain/chess/movegen/move/move.chess.js";
import { squareToCoord } from "@/domain/chess/utils/coord.utils.js";
// import { notationToPromotionFlag } from "@/domain/chess/piece/piece.notation.js";
import { MoveInputDTO, MoveResponseDTO } from "./move.types.js";
import { validateMoveRequest } from "./move.validation.js";
import { makeMove } from "@/domain/chess/movegen/move/move.make.js";
import { PIECE_COLOURS } from "@/domain/chess/piece/piece.constants.js";
import { toMoveSchema } from "./move.util.js";
import { toGameEntity, updatePlayerClockOnMove } from "../game.util.js";
import { GameEntity } from "../game.types.js";

export async function queryLegalMoves(
  gameId: string,
  // ): Promise<MoveResponseDTO[]> {
): Promise<any> {
  const game = await gameService.getGameById(gameId);
  if (!game)
    throw new NotFound(`Error fetching game: id (${gameId}) not resolvable`);
  const board = new Board(game.board.fen);
  const legalMoves = generateLegalMoves(board);
  const moves: Record<string, MoveResponseDTO[]> = {};
  for (const move of legalMoves) {
    const from = squareToCoord(getFrom(move));
    const to = squareToCoord(getTo(move));
    (moves[from] = moves[from] ?? []).push({
      from,
      to,
    });
  }
  console.log(moves);
  // const moves: MoveResponseDTO[] = generateLegalMoves(board).map((move) => {
  //   return {
  //     from: squareToCoord(getFrom(move)),
  //     to: squareToCoord(getTo(move)),
  //   };
  // });
  return moves;
}

export async function applyMove(
  gameId: string,
  moveInput: MoveInputDTO,
): Promise<GameEntity> {
  const game = await gameService.getGameById(gameId);
  if (!game) throw new NotFound(`Error finding game: id ${gameId}`);

  const board = new Board(game.board.fen);

  const validatedMove = validateMoveRequest(board, moveInput);

  if (!validatedMove)
    throw new BadRequest(`Error with move request: illegal move`);

  makeMove(board, validatedMove);

  const moveTimestamp = new Date();
  const updatedGame = await gameService.appendMove(gameId, {
    players: updatePlayerClockOnMove(game, moveTimestamp),
    boardState: board.toFen(),
    move: toMoveSchema(game, validatedMove, moveTimestamp),
    lastMoveAt: moveTimestamp,
  });

  if (!updatedGame) throw new Error("Something happened bad");
  return toGameEntity(updatedGame);
}
