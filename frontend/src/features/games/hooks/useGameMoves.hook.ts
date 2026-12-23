import { useState } from "react";
import { moveService } from "../services/move.service";

export interface ActiveMove {
  from: string;
  to?: string;
  isPromotion?: boolean;
}
export function useGameMoves(
  gameId: string,
  setPromotionModalOpen: (isOpen: boolean) => void,
  refreshGameState: () => Promise<void>,
) {
  const [activeMove, setActiveMove] = useState<ActiveMove | null>(null);

  const updateMoveState = async (move: ActiveMove | null): Promise<void> => {
    if (!move) {
      setActiveMove(null);
      return;
    }

    if (move.isPromotion) {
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

    setActiveMove(null);
  };
  return {
    activeMove,
    updateMoveState,
    setPromotion,
  };
}
