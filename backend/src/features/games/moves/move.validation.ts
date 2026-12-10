import { Board } from "@/domain/chess/board/board.chess.js";
import {
  getFrom,
  getTo,
  getFlag,
} from "@/domain/chess/movegen/move/move.chess.js";
import {
  MOVE_FLAGS,
  MoveFlag,
} from "@/domain/chess/movegen/move/move.constants.js";
import { generateLegalMoves } from "@/domain/chess/movegen/move/move.generator.js";
import { makeMove } from "@/domain/chess/movegen/move/move.make.js";
import { Move } from "@/domain/chess/movegen/move/move.types.js";
import { coordToSquare } from "@/domain/chess/utils/coord.utils.js";
import { create } from "@/features/user-sessions/user-session.repository.js";
import { MoveInputDTO } from "./move.types.js";
import { getPromotionNotation } from "@/domain/chess/utils/move.utils.js";

export function validateMoveRequest(
  board: Board,
  moveInput: MoveInputDTO,
): Move | null {
  const legalMoves = generateLegalMoves(board);
  const fromSquare = coordToSquare(moveInput.from);
  const toSquare = coordToSquare(moveInput.to);
  for (const move of legalMoves) {
    if (
      getFrom(move) === fromSquare &&
      getTo(move) === toSquare &&
      getPromotionNotation(getFlag(move)) === moveInput.promotion
    ) {
      return move;
    }
  }
  return null;
}
