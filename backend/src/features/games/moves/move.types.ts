import { PromotionNotation } from "@/domain/chess/utils/move.utils.js";
import { IMove } from "models/Move.model.js";
// import { GameParams } from "../game.types.js";

export interface MoveEntity extends Omit<IMove, "playedAt"> {}

export interface IMoveRequest {
  gameId: string;
  move: string;
}

export interface MoveInputDTO {
  from: string;
  to: string;
  promotion?: PromotionNotation;
}

export interface MoveResponseDTO {
  from: string;
  to: string;
  // TODO
  promotion?: PromotionNotation | undefined;
  notation?: {
    uci: string;
    san: string;
  };
}
// export interface MoveListResponseDTO {
//   moves: MoveResponseDTO[];
// }
