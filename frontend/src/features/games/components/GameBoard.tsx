import { useEffect, useState, useMemo } from "react";
import "./GameBoard.css";
import Piece from "./Piece";
import HintSquare from "./HintSquare";
import { coordToSquare, squareToCoord } from "../utils/coord.util";
import React from "react";
import { useGameState } from "../hooks/useGameState.hook";
import type { Move } from "../types/game.types";

interface ActiveElement {
  isActive: boolean;
  isDragging: boolean;
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
}
export function usePiece() {
  const [activeSquare, setActiveSquare] = useState<string | null>(null);
  const [activeMoves, setActiveMoves] = useState<Move[] | null>(null);

  return {
    activeSquare,
    setActiveSquare,
    activeMoves,
    setActiveMoves,
  };
}

export default function GameBoard({ gameId }: { gameId: string }) {
  gameId = "6b1896c15d22015b9da7f2f3";

  const { moves, occupancy } = useGameState(gameId);
  const { activeSquare, setActiveSquare, activeMoves, setActiveMoves } =
    usePiece();

  const boardSquares = useMemo(() => {
    return Array.from({ length: 64 }, (_, square) => {
      const coord = squareToCoord(square);
      const squareOccupancy = occupancy?.occupancy[coord];
      const squareMoves = moves?.moves[coord] ?? null;
      const isHidden = activeMoves
        ? !activeMoves.some((m) => m.to === coord)
        : true;
      return (
        <React.Fragment key={coord}>
          {squareOccupancy && (
            <Piece
              type={squareOccupancy.piece}
              colour={squareOccupancy.colour}
              position={coord}
              moves={squareMoves}
              setActiveSquare={setActiveSquare}
              setActiveMoves={setActiveMoves}
            />
          )}

          <HintSquare isHidden={isHidden} position={coord} />
        </React.Fragment>
      );
    });
  }, [occupancy, moves, activeMoves]);
  return (
    <>
      <div className="board flipped">{boardSquares ?? <h1>Balls</h1>}</div>
      {activeSquare}
      {activeMoves &&
        activeMoves.map((m) => (
          <h1 key={m.to}>
            {m.from}
            {m.to}
          </h1>
        ))}
    </>
  );
}

// {Object.entries(occupancy.occupancy).map(([square, piece]) => (
// <Piece
//   key={square}
//   type={piece!.piece}
//   colour={piece!.colour}
//   position={square}
//   moves={moves.moves[square]!}
//   set={setActiveSquare}
// />
// ))}
