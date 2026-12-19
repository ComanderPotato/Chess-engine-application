import { useCallback, useEffect, useState } from "react";
import type { MoveList, OccupancyList } from "../types/game.types";
import { gameService } from "../services/game.service";
import { moveService } from "../services/move.service";

export function useGameState(gameId: string) {
  const [moves, setMoves] = useState<MoveList | null>(null);
  const [occupancy, setOccupancy] = useState<OccupancyList | null>(null);
  const [loading, setLoading] = useState(true);
  // const [error, setError] = useState<Error | null>(null);

  const refreshGameState = useCallback(async () => {
    setLoading(true);
    const [newMoves, newOccupancy] = await Promise.all([
      moveService.fetchMoves(gameId),
      gameService.fetchOccupancy(gameId),
    ]);

    setMoves(newMoves);
    setOccupancy(newOccupancy);
    setLoading(false);
  }, [gameId]);

  useEffect(() => {
    refreshGameState();
  }, [refreshGameState]);
  return { moves, occupancy, loading, refreshGameState };
}
