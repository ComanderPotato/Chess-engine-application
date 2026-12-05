import { IMove } from "models/Move.model.js";
import { GameParams } from "../game.types.js";

export type PromotionNotation = "k" | "b" | "r" | "q";
export interface IMoveRequest {
  gameId: string;
  move: string;
}

export interface MovesRequest extends GameParams {
  side: "white" | "black";
}
export interface MoveInputDTO {
  from: string;
  to: string;
  promotion?: PromotionNotation;
}

export interface MoveResponse {
  from: string;
  to: string;
  promotion?: PromotionNotation;
}
export interface MovesResponseDTO {
  moves: MoveResponse[];
}
