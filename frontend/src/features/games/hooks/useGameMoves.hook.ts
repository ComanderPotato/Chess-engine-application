import { useState } from "react";
import { moveService } from "../services/move.service";
import type { Move } from "../types/game.types";

export interface ActiveMove {
  from: string;
  to?: string;
  isPromotion?: boolean;
}
export function useActivePiece() {
  const [activeMove, setActiveMove] = useState<ActiveMove | null>(null);
  const [activeMoves, setActiveMovesState] = useState<ActiveMove[] | null>(
    null,
  );

  const setActiveMoves = (moves: Move[] | null) => {
    if (!moves) {
      setActiveMovesState(null);
      return;
    }

    const processedMoves = Array.from(
      new Map(
        moves.map((move) => [
          move.to,
          {
            from: move.from,
            to: move.to,
            isPromotion: !!move.promotion,
          },
        ]),
      ).values(),
    );

    setActiveMovesState(processedMoves);
  };
  return {
    activeMove,
    setActiveMove,
    activeMoves,
    setActiveMoves,
  };
}
export function useGameMoves(
  gameId: string,
  setPromotionModalOpen: (isOpen: boolean) => void,
  refreshGameState: () => Promise<void>,
) {
  const { activeMove, setActiveMove, activeMoves, setActiveMoves } =
    useActivePiece();

  const setFrom = (from: string) => {
    setActiveMove(() => ({
      from,
    }));
  };
  const setDestination = async (to: string, isPromotion: boolean) => {
    if (!activeMove?.from) return;
    const move = {
      ...activeMove,
      to,
    };
    if (isPromotion) {
      setActiveMove(move);
      setPromotionModalOpen(true);
      return;
    }
    await applyMove(move);
  };
  const setPromotion = async (promotion: string) => {
    if (!activeMove) return;
    setPromotionModalOpen(false);
    const move = {
      ...activeMove,
      promotion,
    };
    await applyMove(move, promotion);
  };
  const applyMove = async (move: ActiveMove, promotion?: string) => {
    if (!move.from || !move.to) return;
    await moveService.makeMove(gameId, move.from!, move.to!, promotion);

    await refreshGameState();

    setActiveMoves(null);
    setActiveMove(null);
  };
  return {
    activeMove,
    setFrom,
    setDestination,
    setPromotion,
    activeMoves,
    setActiveMoves,
  };
}
