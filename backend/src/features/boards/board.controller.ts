import { Req, Res, Next } from "@/shared/types/express.types.js";
import { Board } from "@/domain/chess/board/board.chess.js";
import { generateLegalMoves } from "@/domain/chess/movegen/move/move.generator.js";
import {
  getFlag,
  getFrom,
  getTo,
} from "@/domain/chess/movegen/move/move.chess.js";

const board = new Board();
export function test(req: Req, res: Res) {
  const moves = generateLegalMoves(board).map((move) => {
    return {
      from: getFrom(move),
      to: getTo(move),
      flag: getFlag(move),
    };
  });

  res.status(200).json({ moves: moves });
}
