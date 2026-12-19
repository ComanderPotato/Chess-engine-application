import "./Piece.css";
import "./Square.css";
import type { Move } from "../types/game.types";
// import type { ActiveMove } from "../hooks/useGameMoves.service";
interface PieceProps {
  type: string;
  colour: string;
  position: string;
  moves: Move[] | null;
  setFrom: (from: string) => void;
  setActiveMoves: (e: Move[] | null) => void;
  setActivePiece: (piece: HTMLDivElement) => void;
}
export default function Piece(props: PieceProps) {
  const pieceClass = `${props.colour}-${props.type}`;

  return (
    <div
      className={`piece ${pieceClass} square-${props.position}`}
      key={props.position}
      onClick={() => {
        props.setFrom(props.position);
        props.setActiveMoves(props.moves);
      }}
      // draggable={true}
      onMouseDown={(e) => {
        props.setActivePiece;
        props;
        props.setActivePiece(e.currentTarget);
        // e.currentTarget.classList.add("dragged");
        // console.log(e.currentTarget.classList);
        // console.log(e);
      }}
      onMouseUp={(e) => {}}
    ></div>
  );
}
