import type { OccupancyList } from "../types/game.types";

export const gameService = {
  root: "/api/games/",
  async fetchOccupancy(gameId: string): Promise<OccupancyList | null> {
    const url = `${this.root}${gameId}/occupancy`;
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      return data;
    } catch {
      return null;
    }
  },
};
