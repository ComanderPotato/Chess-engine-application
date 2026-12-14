import { useEffect, useState } from "react";
import { fetchMoves } from "../services/fetchMoves.service";
import { fetchOccupancy } from "../services/fetchOccupancy.service";
import type { MoveList, OccupancyList } from "../types/game.types";

export function useGameState(gameId: string) {
  const [moves, setMoves] = useState<MoveList | null>(null);
  const [occupancy, setOccupancy] = useState<OccupancyList | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchGameState() {
      try {
        setLoading(true);
        setError(null);

        const [fetchedMoves, fetchedOccupancy] = await Promise.all([
          fetchMoves(gameId),
          fetchOccupancy(gameId),
        ]);

        setMoves(fetchedMoves);
        setOccupancy(fetchedOccupancy);
      } catch (err) {
        setError(
          err instanceof Error ? err : new Error("Failed to fetch game state"),
        );
      } finally {
        setLoading(false);
      }
    }

    fetchGameState();
  }, [gameId]);
  return { moves, occupancy, loading, error };
}
