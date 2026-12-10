import { IMove } from "models/Move.model.js";
import { MoveEntity, MoveResponseDTO } from "./move.types.js";
import { squareToCoord } from "@/domain/chess/utils/coord.utils.js";
import { isWhite } from "@/domain/chess/piece/piece.chess.js";
import { Move } from "@/domain/chess/movegen/move/move.types.js";
import * as moveChess from "@/domain/chess/movegen/move/move.chess.js";
import { GameEntity } from "../game.types.js";
import { PIECE_COLOURS } from "@/domain/chess/piece/piece.constants.js";
import { PieceColourStr } from "@/domain/chess/piece/piece.format.js";
import { dateDiffInMs } from "@/shared/utils/time.util.js";
import { MoveFlag } from "@/domain/chess/movegen/move/move.constants.js";
import { getPromotionNotation } from "@/domain/chess/utils/move.utils.js";
import { toSAN, toUCI } from "@/domain/chess/movegen/move/move.notation.js";

export function calculateMovePly(
  fullMoveClock: number,
  activeColour: PieceColourStr,
): number {
  const side =
    activeColour === "white" ? PIECE_COLOURS.White : PIECE_COLOURS.Black;

  return 2 * (fullMoveClock - 1) + (isWhite(side) ? 0 : 1);
}

// TODO: Maybe function for notation in domain logic
export function toMoveSchema(
  game: GameEntity,
  move: Move,
  moveTimestamp: Date,
): IMove {
  const { fullMoveClock, activeColour } = game.board;
  return {
    ply: calculateMovePly(fullMoveClock, activeColour),
    from: moveChess.getFrom(move),
    to: moveChess.getTo(move),
    flag: moveChess.getFlag(move),
    playedAt: moveTimestamp,
    elapsedTime: dateDiffInMs(game.lastMoveAt || game.createdAt, moveTimestamp),
  };
}

export function toMoveListResponse(moves: MoveEntity[]): MoveResponseDTO[] {
  return moves.map((move) => toMoveResponse(move));
}
export function toMoveResponse(move: MoveEntity): MoveResponseDTO {
  const domainMove = moveChess.createMove(move.from, move.to, move.flag);

  return {
    from: squareToCoord(move.from),
    to: squareToCoord(move.to),
    promotion: getPromotionNotation(move.flag),
    notation: {
      uci: toUCI(domainMove),
      san: toSAN(domainMove),
    },
  };
}
export function toMoveListEntity(moves: IMove[]): MoveEntity[] {
  return moves.map((move) => toMoveEntity(move));
}
export function toMoveEntity(move: IMove): MoveEntity {
  return {
    ply: move.ply,
    from: move.from,
    to: move.to,
    flag: move.flag,
    elapsedTime: move.elapsedTime,
  };
}
// export function toMoveListResponse(moves: IMove[]): MoveResponseDTO[] {
//   return { moves: moves.map((move) => toMoveResponse(move)) };
// }

// export function toMoveEntity(move: IMove): MoveEntity {
//   return {
//     from: squareToCoord(move.from),
//     to: squareToCoord(move.to),
//   };
// }
