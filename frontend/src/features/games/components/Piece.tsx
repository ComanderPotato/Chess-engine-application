// export default function Piece({
//   piece,
//   position,
// }: {
import { useState } from "react";
import "./Piece.css";
import type { Move } from "../types/game.types";
interface PieceProps {
  type: string;
  colour: string;
  position: string;
  moves: Move[] | null;
  setActiveSquare: (e: string) => void;
  setActiveMoves: (e: Move[] | null) => void;
}
function getFileRank(coords: string): [number, number] {
  const file = Number(coords.charCodeAt(0) - "a".charCodeAt(0));
  const rank = 8 - Number(coords.at(1)!);

  const flipped = false;
  const x = flipped ? 7 - file : file;
  const y = flipped ? 7 - rank : rank;
  return [x, y];
}
export default function Piece(props: PieceProps) {
  const pieceClass = `${props.colour}-${props.type}`;
  const [coords, setCoords] = useState<[number, number]>([0, 0]);
  const [file, rank] = getFileRank(props.position);

  return (
    <div
      className={`piece ${pieceClass}`}
      key={props.position}
      style={{
        transform: `translate(${file}00%, ${rank}00%)`,
        top: `${coords?.[0]}px`,
        left: `${coords?.[1]}px`,
      }}
      onClick={(e) => {
        props.setActiveSquare(props.position);
        console.log(props.moves);
        props.setActiveMoves(props.moves);
      }}
      // onClick={(e) => console.log(...props.moves)}
      // draggable={true}
      // onDragStart={(e) => setCoords(dragStart(e))}
      // onDragOver={(e) => e.preventDefault()}
    ></div>
  );
}
