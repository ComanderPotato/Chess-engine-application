import "./Piece.css";
import "./Square.css";
import { coordToFile, coordToRank } from "../utils/coord.util";
// import type { ActiveMove } from "../hooks/useGameMoves.service";
interface PieceProps {
  type: string;
  colour: string;
  position: string;
  // moves: Move[] | null;
  // setFrom: (from: string) => void;
  // handleMouseDown: (
  //   e: React.MouseEvent<HTMLDivElement>,
  //   position: string,
  // ) => void;
}
export function convertCoordsToTile(
  coords: string,
): [file: number, rank: number] {
  const file = coordToFile(coords) + 1;
  const rank = coordToRank(coords) + 1;
  return [file, rank];
}
export function tileToCoords(tile: [file: number, rank: number]): string {
  const fileCoord = String.fromCharCode(tile[0] - 1 + "a".charCodeAt(0));

  const rankCoord = String(tile[1]);
  return `${fileCoord}${rankCoord}`;
}
export default function Piece(props: PieceProps) {
  const pieceClass = `${props.colour}-${props.type}`;
  const tile = convertCoordsToTile(props.position);

  return (
    <div
      className={`piece ${pieceClass} square-${tile.join("")}`}
      key={props.position}
    ></div>
  );
}
