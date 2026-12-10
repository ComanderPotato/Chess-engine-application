import { getColour, getType, isWhite, normaliseColour } from "./piece.chess.js";
import { PIECE_TYPES } from "./piece.constants.js";
import { Piece } from "./piece.types.js";

export type PieceColourStr = "white" | "black";
export type PieceTypeStr =
  "" | "pawn" | "knight" | "bishop" | "rook" | "queen" | "king";

export const COLOUR_STR_MAP = ["white", "black"] as const;
export function pieceToString(piece: Piece): string {
  const pieceType = getType(piece);
  const pieceColour = getColour(piece);
  return pieceType === PIECE_TYPES.Empty
    ? ""
    : `${pieceColourToString(pieceColour)} ${pieceTypeToString(pieceType)}`;
}

export function pieceTypeToString(piece: Piece): PieceTypeStr {
  const pieceType = getType(piece);
  switch (pieceType) {
    case PIECE_TYPES.Pawn:
      return `pawn`;
    case PIECE_TYPES.King:
      return `king`;
    case PIECE_TYPES.Knight:
      return `knight`;
    case PIECE_TYPES.Queen:
      return `queen`;
    case PIECE_TYPES.Rook:
      return `rook`;
    case PIECE_TYPES.Bishop:
      return `bishop`;
  }
  return "";
}
export function pieceColourToString(piece: Piece): PieceColourStr {
  return COLOUR_STR_MAP[normaliseColour(getColour(piece))]!;
}
