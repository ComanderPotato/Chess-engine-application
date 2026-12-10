import * as coordUtils from "../../utils/coord.utils.js";
import * as moveUtils from "../../utils/move.utils.js";
import * as moveChess from "./move.chess.js";
import * as moveTypes from "./move.types.js";

export function toUCI(move: moveTypes.Move): string {
  const fromCoord = coordUtils.squareToCoord(moveChess.getFrom(move));
  const toCoord = coordUtils.squareToCoord(moveChess.getTo(move));
  const flag = moveChess.getFlag(move);
  const promotionNotation = moveUtils.getPromotionNotation(flag) ?? "";
  return `${fromCoord}${toCoord}${promotionNotation}`;
}

export function toSAN(move: moveTypes.Move): string {
  return "";
}
