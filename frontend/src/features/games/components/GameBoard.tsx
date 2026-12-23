import { useEffect, useMemo, useRef, useState } from "react";
import "./GameBoard.css";
import Piece from "./Piece";
import HintSquare from "./HintSquare";
import { useGameState } from "../hooks/useGameState.hook";
import { useGameMoves } from "../hooks/useGameMoves.hook";
import PromotionModal from "./PromotionModal";
import { useActivePiece } from "../hooks/useActivePiece.hook";
import HoverSquare from "./HoverSquare";

export default function GameBoard({ gameId }: { gameId: string }) {
  const [promotionModalOpen, setPromotionModalOpen] = useState(false);
  const { moves, occupancy, refreshGameState } = useGameState(gameId);
  const { activeMove, setPromotion, updateMoveState } = useGameMoves(
    gameId,
    setPromotionModalOpen,
    refreshGameState,
  );

  const boardRef = useRef<HTMLDivElement | null>(null);
  const {
    currentTile,
    activeMoves,
    handleMouseUp,
    handleMouseDown,
    handleMouseMove,
  } = useActivePiece(boardRef, moves, updateMoveState);
  useEffect(() => {
    const root = document.querySelector("#root") as HTMLElement;
    if (!root) return;

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp, handleMouseDown]);

  const pieces = useMemo(() => {
    if (!occupancy || !moves) return;
    return Object.keys(occupancy.occupancy).map((coord) => {
      const squareOccupancy = occupancy.occupancy[coord]!;
      return (
        <Piece
          key={`occupied-${coord}`}
          type={squareOccupancy.piece}
          colour={squareOccupancy.colour}
          position={coord}
        />
      );
    });
  }, [occupancy, moves]);
  return (
    <>
      <div className="board" ref={boardRef}>
        {pieces}
        {activeMoves &&
          activeMoves.map((move) => (
            <HintSquare
              isHidden={false}
              square={move.to!}
              key={`hint-${move.to!}`}
            />
          ))}
        {currentTile && <HoverSquare coords={currentTile} />}
        {promotionModalOpen && (
          <PromotionModal
            position={activeMove!.to!}
            side="white"
            setPromotion={setPromotion}
          />
        )}
      </div>
    </>
  );
}
