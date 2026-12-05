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

function getPromotion(flag: MoveFlag): string | undefined {
  switch (flag) {
    case MOVE_FLAGS.KnightPromotion:
    case MOVE_FLAGS.KnightPromotionCapture:
      return "k";
    case MOVE_FLAGS.BishopPromotion:
    case MOVE_FLAGS.BishopPromotionCapture:
      return "b";
    case MOVE_FLAGS.RookPromotion:
    case MOVE_FLAGS.RookPromotionCapture:
      return "r";
    case MOVE_FLAGS.QueenPromotion:
    case MOVE_FLAGS.QueenPromotionCapture:
      return "q";
    default:
      return undefined;
  }
}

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
      getPromotion(getFlag(move)) === moveInput.promotion
    ) {
      return move;
    }
  }
  return null;
}
