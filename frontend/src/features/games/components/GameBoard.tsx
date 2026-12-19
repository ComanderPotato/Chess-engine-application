import { useState } from "react";
import "./GameBoard.css";
import Piece from "./Piece";
import HintSquare from "./HintSquare";
import { useGameState } from "../hooks/useGameState.hook";
import type { Move } from "../types/game.types";
import { useGameMoves } from "../hooks/useGameMoves.hook";
import PromotionModal from "./PromotionModal";
// import { sharedTest } from "@chess/shared";
import { useDragPiece } from "../hooks/useDragPiece.hook";

// interface MoveState {
//     from: string | null;
//     to: string | null;
// }
export function usePiece() {
  const [from, setFrom] = useState<string | null>(null);
  const [activeMoves, setActiveMoves] = useState<Move[] | null>(null);

  return {
    from,
    setFrom,
    activeMoves,
    setActiveMoves,
  };
}

export default function GameBoard({ gameId }: { gameId: string }) {
  const [promotionModalOpen, setPromotionModalOpen] = useState(false);
  const { moves, occupancy, refreshGameState } = useGameState(gameId);
  const {
    activeMove,
    setFrom,
    setDestination,
    setPromotion,
    activeMoves,
    setActiveMoves,
  } = useGameMoves(gameId, setPromotionModalOpen, refreshGameState);
  const { activePiece, setActivePiece } = useDragPiece();

  return (
    <>
      <div className="board flipped">
        {occupancy &&
          moves &&
          Object.keys(occupancy.occupancy).map((coord) => {
            const squareOccupancy = occupancy.occupancy[coord]!;
            const pieceMoves = moves.moves[coord] ?? null;
            return (
              <Piece
                key={`occupied-${coord}`}
                type={squareOccupancy.piece}
                colour={squareOccupancy.colour}
                position={coord}
                moves={pieceMoves}
                setFrom={setFrom}
                setActiveMoves={setActiveMoves}
                setActivePiece={setActivePiece}
              />
            );
          })}
        {activeMoves &&
          activeMoves.map((move) => (
            <HintSquare
              isHidden={false}
              setDestination={setDestination}
              square={move.to!}
              isPromotion={move.isPromotion!}
              key={`hint-${move.to!}`}
            />
          ))}
        {promotionModalOpen && (
          <PromotionModal
            position={activeMove!.to!}
            side="white"
            setPromotion={setPromotion}
          />
        )}
        {/*     <PromotionModal position={"h8"} side={"white"} />
        {activeMove && activeMove.to && activeMove.promotion && (
          <PromotionModal position={activeMove.to} side={"white"} />
        )}*/}
      </div>
    </>
  );
}
