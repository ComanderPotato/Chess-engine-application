import { getType, isWhite } from "./piece.chess.js";
import { PIECE_TYPES, PieceToNotation } from "./piece.constants.js";
import { Piece } from "./piece.types.js";

export function pieceToString(piece: Piece): string {
  const pieceType = getType(piece);
  const pieceLetter: string = PieceToNotation[pieceType]!;
  const colour = isWhite(piece) ? "White" : "Black";
  switch (pieceLetter) {
    case "p":
      return `${colour} Pawn`;
    case "k":
      return `${colour} King`;
    case "n":
      return `${colour} Knight`;
    case "q":
      return `${colour} Queen`;
    case "r":
      return `${colour} Rook`;
    case "b":
      return `${colour} Bishop`;
  }
  return "";
}

export function pieceTypeToString(piece: Piece): string {
  const pieceType = getType(piece);
  // const pieceLetter: string = PieceToNotation[pieceType]!;
  switch (pieceType) {
    case PIECE_TYPES.Pawn:
      return `Pawn`;
    case PIECE_TYPES.King:
      return `King`;
    case PIECE_TYPES.Knight:
      return `Knight`;
    case PIECE_TYPES.Queen:
      return `Queen`;
    case PIECE_TYPES.Rook:
      return `Rook`;
    case PIECE_TYPES.Bishop:
      return `Bishop`;
  }
  return "";
}
export function pieceColourToString(piece: Piece): string {
  return isWhite(piece) ? "White" : "Black";
}
